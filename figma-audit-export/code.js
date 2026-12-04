const targetNode = "207:1072";
const targetFile = "a1iDABntTwsXRi4wbAjRaH";
const geometry = "x y width height rotation visible opacity blendMode absoluteBoundingBox absoluteRenderBounds".split(" ");
const layout = "layoutMode layoutWrap layoutPositioning layoutAlign layoutGrow layoutSizingHorizontal layoutSizingVertical primaryAxisAlignItems counterAxisAlignItems counterAxisAlignContent paddingTop paddingRight paddingBottom paddingLeft itemSpacing counterAxisSpacing minWidth maxWidth minHeight maxHeight constraints strokesIncludedInLayout clipsContent layoutGrids gridStyleId".split(" ");
const appearance = "fills strokes strokeWeight strokeAlign strokeCap strokeJoin dashPattern strokeTopWeight strokeRightWeight strokeBottomWeight strokeLeftWeight cornerRadius topLeftRadius topRightRadius bottomLeftRadius bottomRightRadius cornerSmoothing effects fillStyleId strokeStyleId effectStyleId".split(" ");
const state = "variantProperties componentProperties componentPropertyDefinitions componentPropertyReferences reactions overrides boundVariables explicitVariableModes resolvedVariableModes".split(" ");
const typography = "fontName fontSize fontWeight lineHeight letterSpacing textCase textDecoration paragraphIndent paragraphSpacing textStyleId textAlignHorizontal textAlignVertical textAutoResize textTruncation maxLines listSpacing".split(" ");
const segmentFields = "fontName fontSize fontWeight lineHeight letterSpacing textCase textDecoration fills fillStyleId textStyleId paragraphIndent paragraphSpacing listOptions indentation".split(" ");
const issues = [];

function describeError(node, property, error) {
  issues.push({ id: node.id, property, message: String(error) });
}

function clean(value) {
  if (value === figma.mixed) return { mixed: true };
  if (Array.isArray(value)) return value.map(clean);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, clean(item)]));
  }
  return value;
}

function read(node, properties) {
  const result = {};
  for (const property of properties) {
    try {
      if (property in node && node[property] !== undefined) {
        result[property] = clean(node[property]);
      }
    } catch (error) {
      describeError(node, property, error);
    }
  }
  return result;
}

async function mapBatches(items, operation) {
  const results = [];
  for (let offset = 0; offset < items.length; offset += 40) {
    results.push(...await Promise.all(items.slice(offset, offset + 40).map(operation)));
  }
  return results;
}

async function exportDesign() {
  if (!(await figma.getNodeByIdAsync(targetNode))) {
    throw new Error("Hãy mở đúng file thiết kế có node 207:1072 trước khi xuất.");
  }
  figma.skipInvisibleInstanceChildren = false;
  const nodes = [];
  const instances = [];
  const styleIds = new Set();
  const variableIds = new Set();

  function indexReferences(value, key) {
    if (typeof value === "string" && key?.endsWith("StyleId") && value) styleIds.add(value);
    if (!value || typeof value !== "object") return;
    if (value.type === "VARIABLE_ALIAS" && value.id) variableIds.add(value.id);
    for (const [childKey, child] of Object.entries(value)) indexReferences(child, childKey);
  }

  for (const page of figma.root.children) {
    await page.loadAsync();
    const pending = [[page, null, null]];
    while (pending.length) {
      const [node, sectionId, screenId] = pending.pop();
      const parent = node.parent;
      const section = node.type === "SECTION" ? node.id : sectionId;
      const screen = node.type === "FRAME" && (parent?.type === "SECTION" || parent?.type === "PAGE") ? node.id : screenId;
      const row = {
        id: node.id,
        parentId: parent?.type === "DOCUMENT" ? null : parent?.id ?? null,
        pageId: page.id,
        sectionId: section,
        screenId: screen,
        type: node.type,
        name: node.name,
        geometry: read(node, geometry),
        layout: read(node, layout),
        appearance: read(node, appearance),
        state: read(node, state),
      };
      if (node.type === "TEXT") {
        row.text = { ...read(node, typography), characters: node.characters };
        try {
          row.text.runs = clean(node.getStyledTextSegments(segmentFields));
        } catch (error) {
          describeError(node, "getStyledTextSegments", error);
        }
      }
      indexReferences(row);
      nodes.push(row);
      if (node.type === "INSTANCE") instances.push([node, row]);
      if ("children" in node) {
        for (let index = node.children.length - 1; index >= 0; index--) {
          pending.push([node.children[index], section, screen]);
        }
      }
    }
  }

  const definitions = new Map();
  await mapBatches(instances, async ([node, row]) => {
    try {
      const main = await node.getMainComponentAsync();
      row.state.mainComponentId = main?.id ?? null;
      if (!main || definitions.has(main.id)) return;
      const set = main.parent?.type === "COMPONENT_SET" ? main.parent : null;
      const definition = {
        id: main.id,
        name: main.name,
        remote: main.remote,
        ...read(main, ["variantProperties", "componentPropertyDefinitions"]),
        ...(set ? { componentSet: { id: set.id, name: set.name, ...read(set, ["componentPropertyDefinitions"]) } } : {}),
      };
      definitions.set(main.id, definition);
    } catch (error) {
      describeError(node, "getMainComponentAsync", error);
    }
  });

  const localStyleGroups = await Promise.all([
    figma.getLocalPaintStylesAsync(), figma.getLocalTextStylesAsync(),
    figma.getLocalEffectStylesAsync(), figma.getLocalGridStylesAsync(),
  ]);
  const stylesById = new Map(localStyleGroups.flat().map(style => [style.id, style]));
  const referencedStyles = await mapBatches([...styleIds].filter(id => !stylesById.has(id)), async id => {
    try { return await figma.getStyleByIdAsync(id); }
    catch (error) { describeError({ id }, "getStyleByIdAsync", error); return null; }
  });
  for (const style of referencedStyles) if (style) stylesById.set(style.id, style);
  const styles = [...stylesById.values()].map(style => ({
    id: style.id, name: style.name, type: style.type, remote: style.remote,
    ...read(style, [...typography, "paints", "effects", "layoutGrids", "boundVariables"]),
  }));
  for (const style of styles) indexReferences(style);

  const localVariables = await figma.variables.getLocalVariablesAsync();
  const variablesById = new Map(localVariables.map(variable => [variable.id, variable]));
  const visited = new Set(variablesById.keys());
  for (const variable of localVariables) indexReferences(variable.valuesByMode);
  for (let ids = [...variableIds].filter(id => !visited.has(id)); ids.length; ids = [...variableIds].filter(id => !visited.has(id))) {
    ids.forEach(id => visited.add(id));
    const variables = await mapBatches(ids, async id => {
      try { return await figma.variables.getVariableByIdAsync(id); }
      catch (error) { describeError({ id }, "getVariableByIdAsync", error); return null; }
    });
    for (const variable of variables) if (variable) {
      variablesById.set(variable.id, variable);
      indexReferences(variable.valuesByMode);
    }
  }
  const variables = [...variablesById.values()].map(variable => ({
    id: variable.id, name: variable.name,
    ...read(variable, ["remote", "resolvedType", "variableCollectionId", "valuesByMode", "scopes"]),
  }));
  const collections = new Map((await figma.variables.getLocalVariableCollectionsAsync()).map(collection => [collection.id, collection]));
  const extraCollections = await mapBatches([...new Set(variables.map(variable => variable.variableCollectionId))].filter(id => id && !collections.has(id)), async id => {
    try { return await figma.variables.getVariableCollectionByIdAsync(id); }
    catch (error) { describeError({ id }, "getVariableCollectionByIdAsync", error); return null; }
  });
  for (const collection of extraCollections) if (collection) collections.set(collection.id, collection);

  return {
    schema: "figma-design-audit/v1", source: { fileKey: targetFile, anchorNodeId: targetNode, name: figma.root.name },
    nodes, styles, variables, collections: [...collections.values()].map(collection => ({
      id: collection.id, name: collection.name, ...read(collection, ["remote", "modes", "defaultModeId"]),
    })),
    definitions: [...definitions.values()], issues,
    unresolved: {
      styles: [...styleIds].filter(id => !stylesById.has(id)),
      variables: [...variableIds].filter(id => !variablesById.has(id)),
    },
  };
}

figma.showUI(__html__, { width: 370, height: 200 });
figma.ui.onmessage = async message => {
  if (message.type !== "export") return;
  try { figma.ui.postMessage({ type: "result", data: await exportDesign() }); }
  catch (error) { figma.ui.postMessage({ type: "error", message: String(error) }); }
};
