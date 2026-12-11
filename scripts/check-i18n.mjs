import { readdirSync, readFileSync } from "node:fs";
import ts from "typescript";

const languages = ["en", "vi"];
const catalogs = new Map();
const issues = [];
const pluralSuffix = /_(zero|one|two|few|many|other)$/;
const tokens = (text) =>
  [
    ...new Set(
      [...text.matchAll(/{{\s*([^},\s]+)(?:[^}]*)}}/g)].map(
        (match) => match[1],
      ),
    ),
  ]
    .sort()
    .join(", ");

for (const language of languages) {
  const directory = new URL(`../public/locales/${language}/`, import.meta.url);
  const namespaces = new Map();
  for (const name of readdirSync(directory).filter((file) =>
    file.endsWith(".json"),
  )) {
    const messages = JSON.parse(readFileSync(new URL(name, directory), "utf8"));
    if (!Object.keys(messages).length)
      issues.push(`${language}/${name} is empty`);
    for (const [key, text] of Object.entries(messages)) {
      if (typeof text !== "string" || !text.trim())
        issues.push(`${language}/${name}: empty value for ${key}`);
    }
    namespaces.set(name.slice(0, -5), messages);
  }
  catalogs.set(language, namespaces);
}

const namespaces = new Set([
  "common",
  ...[...catalogs.values()].flatMap((catalog) => [...catalog.keys()]),
]);
for (const namespace of namespaces) {
  const messages = languages.map((language) =>
    catalogs.get(language).get(namespace),
  );
  if (messages.some((dictionary) => !dictionary)) {
    issues.push(`${namespace}: missing namespace`);
    continue;
  }
  const keys = new Set(
    messages.flatMap((dictionary) => Object.keys(dictionary)),
  );
  const bases = new Set([...keys].map((key) => key.replace(pluralSuffix, "")));
  for (const key of bases) {
    const plural = [...keys].some(
      (candidate) =>
        pluralSuffix.test(candidate) &&
        candidate.replace(pluralSuffix, "") === key,
    );
    const placeholders = new Set();
    languages.forEach((language, index) => {
      const categories = plural
        ? new Intl.PluralRules(language).resolvedOptions().pluralCategories
        : [];
      const required = plural
        ? categories.map((category) => `${key}_${category}`)
        : [key];
      for (const variant of required) {
        const message = messages[index][variant];
        if (typeof message !== "string")
          issues.push(`${language}/${namespace}: missing ${variant}`);
      }
      for (const [variant, message] of Object.entries(messages[index])) {
        if (
          (variant === key ||
            (plural && variant.replace(pluralSuffix, "") === key)) &&
          typeof message === "string"
        ) {
          placeholders.add(tokens(message));
        }
      }
    });
    if (placeholders.size > 1)
      issues.push(
        `${namespace}: mismatched interpolation variables for ${key}`,
      );
  }
}

const english = catalogs.get("en");
const sourceRoot = new URL("../src/", import.meta.url);
for (const name of readdirSync(sourceRoot, { recursive: true }).filter((file) =>
  /\.tsx?$/.test(file),
)) {
  const source = ts.createSourceFile(
    name,
    readFileSync(new URL(name.replaceAll("\\", "/"), sourceRoot), "utf8"),
    ts.ScriptTarget.Latest,
    true,
  );
  function requireKey(namespace, key, node) {
    if (key.includes(":")) [namespace, key] = key.split(":", 2);
    const dictionary = english.get(namespace);
    if (
      dictionary &&
      (Object.hasOwn(dictionary, key) ||
        Object.hasOwn(dictionary, key + "_other"))
    )
      return;
    const line =
      source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1;
    issues.push(`${name}:${line}: missing ${namespace}:${key}`);
  }

  function visit(node, namespace = "common") {
    if (ts.isBlock(node)) {
      for (const statement of node.statements) {
        if (!ts.isVariableStatement(statement)) continue;
        for (const { initializer } of statement.declarationList.declarations) {
          if (
            !initializer ||
            !ts.isCallExpression(initializer) ||
            initializer.expression.getText(source) !== "useTranslation"
          )
            continue;
          const [argument] = initializer.arguments;
          if (argument && ts.isStringLiteral(argument))
            namespace = argument.text;
        }
      }
    }
    if (
      ts.isCallExpression(node) &&
      ts.isIdentifier(node.expression) &&
      node.expression.text === "t"
    ) {
      const [key] = node.arguments;
      if (key && ts.isStringLiteral(key)) requireKey(namespace, key.text, key);
    }
    if (
      ts.isJsxSelfClosingElement(node) &&
      node.tagName.getText(source) === "Trans"
    ) {
      const attributes = node.attributes.properties.filter(ts.isJsxAttribute);
      const key = attributes.find(
        (attribute) => attribute.name.getText(source) === "i18nKey",
      )?.initializer;
      const ns = attributes.find(
        (attribute) => attribute.name.getText(source) === "ns",
      )?.initializer;
      if (key && ts.isStringLiteral(key))
        requireKey(
          ns && ts.isStringLiteral(ns) ? ns.text : namespace,
          key.text,
          key,
        );
    }
    ts.forEachChild(node, (child) => visit(child, namespace));
  }
  visit(source);
}

if (issues.length) {
  console.error(issues.join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    `Checked ${namespaces.size} namespaces across ${languages.join(", ")}.`,
  );
}
