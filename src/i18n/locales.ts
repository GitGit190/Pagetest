export const languages = [
  { code: "en", name: "English", locale: "en-US" },
  { code: "vi", name: "Tiếng Việt", locale: "vi-VN" },
] as const;

export const defaultLanguage = "en";

export function getLanguage(language?: string) {
  const code = language?.split("-")[0].toLowerCase();
  return languages.find((entry) => entry.code === code) ?? languages[0];
}
