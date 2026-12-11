import { translateError } from "@/i18n/translateError";
import { useTranslation } from "react-i18next";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import MoreIcon from "@/assets/more.svg?react";
import { Field } from "@/component/PageForm";
import "./SecurityPage.css";

const passwordSchema = z
  .object({
    current: z.string().min(1, "validation.enterYourCurrentPassword"),
    password: z
      .string()
      .min(8, "validation.useAtLeastEightCharacters")
      .regex(/\d/, "Include a number.")
      .regex(/[^a-zA-Z0-9\s]/, "Include a special character."),
    confirmation: z.string(),
  })
  .refine(({ password, current }) => password !== current, {
    path: ["password"],
    message: "validation.chooseADifferentPassword",
  })
  .refine(({ password, confirmation }) => password === confirmation, {
    path: ["confirmation"],
    message: "validation.passwordsDoNotMatch",
  });

const initialDevices = [
  "iPhone 11",
  "Galaxy S8",
  "Vivo Y21",
  "iPhone 12",
  "Samsung",
];
const requirements = [
  "copy.minimum8Characters",
  "copy.atLeastOneSpecialCharacter",
  "copy.atLeastOneNumber",
  "copy.cantBeTheSameAsAPrevious",
];

export default function SecurityPage() {
  const { t } = useTranslation("pages");
  const [devices, setDevices] = useState(initialDevices);
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<z.infer<typeof passwordSchema>>({
    resolver: zodResolver(passwordSchema),
  });

  return (
    <div className="page-stack">
      <h2>{t("securitySetting")}</h2>
      <div className="security-columns">
        {/* Mật khẩu và quy tắc mật khẩu. */}
        <form
          className="page-panel page-form security-password"
          onSubmit={handleSubmit(() => {
            reset();
            setSaved(true);
          })}
          noValidate
        >
          <header>
            <h3>{t("password")}</h3>
            <p className="page-caption max-w-[280px]">
              {t("theLastPassPasswordGeneratorCreatesRandom")}
            </p>
          </header>
          <Field
            label={t("currentPassword")}
            error={translateError(t, errors.current?.message)}
          >
            <input
              type="password"
              autoComplete="current-password"
              placeholder={t("currentPassword")}
              {...register("current")}
            />
          </Field>
          <Field
            label={t("newPassword")}
            error={translateError(t, errors.password?.message)}
          >
            <input
              type="password"
              autoComplete="new-password"
              placeholder={t("newPassword")}
              {...register("password")}
            />
          </Field>
          <Field
            label={t("confirmPassword")}
            error={translateError(t, errors.confirmation?.message)}
          >
            <input
              type="password"
              autoComplete="new-password"
              placeholder={t("confirmPassword")}
              {...register("confirmation")}
            />
          </Field>
          <div className="security-rules">
            <strong>{t("rulesForPassword")}</strong>
            <p className="page-caption">{t("toCreateANewPasswordYouHave")}</p>
            <ul>
              {requirements.map((rule) => (
                <li key={t(rule)}>{t(rule)}</li>
              ))}
            </ul>
          </div>
          <div>
            <button type="submit" className="page-button">
              {t("updatePassword")}
            </button>
          </div>
          {saved && (
            <p className="page-feedback" role="status">
              {t("demoPasswordUpdated")}
            </p>
          )}
        </form>

        {/* Danh sách thiết bị đang đăng nhập. */}
        <section className="page-panel security-devices">
          <header>
            <h3>{t("devices")}</h3>
            <p className="page-caption text-small">
              {t("theLastPassPasswordGeneratorCreatesRandom")}
            </p>
          </header>
          <button
            type="button"
            className="page-button w-[177px] text-small font-normal"
            disabled={devices.length === 0}
            onClick={() => setDevices([])}
          >
            {t("signOutFromAllDevices")}
          </button>
          <ul>
            {devices.map((device) => (
              <li key={device}>
                <span>
                  <p className="text-large">{device}</p>
                  <small>{t("recentSession")}</small>
                </span>
                <button
                  type="button"
                  aria-label={t("signOutOf", { name: device })}
                  onClick={() =>
                    setDevices(devices.filter((item) => item !== device))
                  }
                >
                  <MoreIcon aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
          {devices.length === 0 && (
            <p role="status" className="page-caption">
              {t("noActiveDemoDevices")}
            </p>
          )}
          <button>{t("needHelp")}</button>
        </section>
      </div>
    </div>
  );
}
