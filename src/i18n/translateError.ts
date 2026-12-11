import type { TFunction } from "i18next";

export function translateError(t: TFunction, message?: string) {
  return message
    ? t(message, { defaultValue: t("common:validation.invalid") })
    : undefined;
}
