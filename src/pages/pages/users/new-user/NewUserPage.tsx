import { translateError } from "@/i18n/translateError";
import { useTranslation } from "react-i18next";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Field } from "@/component/PageForm";
import "./NewUserPage.css";

const userSchema = z
  .object({
    firstName: z.string().trim().min(1, "validation.enterAFirstName"),
    lastName: z.string().trim().min(1, "validation.enterALastName"),
    company: z.string(),
    email: z.email("validation.enterAValidEmailAddress"),
    password: z.string().min(8, "validation.useAtLeastEightCharacters"),
    repeatPassword: z.string(),
  })
  .refine((values) => values.password === values.repeatPassword, {
    path: ["repeatPassword"],
    message: "validation.passwordsDoNotMatch",
  });

type UserValues = z.infer<typeof userSchema>;

export default function NewUserPage() {
  const { t } = useTranslation("pages");
  const [created, setCreated] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserValues>({
    resolver: zodResolver(userSchema),
  });

  function createUser(values: UserValues) {
    setCreated(values.firstName + " " + values.lastName);
    reset();
  }

  return (
    <div className="page-stack new-user-wrapper">
      {/* Stepper tạo người dùng. */}
      <ol className="page-panel new-user-stepper">
        <li aria-current="step">
          <span aria-hidden="true" />
          {t("userInfo")}
        </li>
        <li>
          <span aria-hidden="true" />
          {t("address")}
        </li>
        <li>
          <span aria-hidden="true" />
          {t("socials")}
        </li>
        <li>
          <span aria-hidden="true" />
          {t("profile")}
        </li>
      </ol>
      <form
        className="page-panel page-form new-user-form"
        noValidate
        onSubmit={handleSubmit(createUser)}
      >
        {created ? (
          <>
            <h2 className="section-heading">{t("userCreated")}</h2>
            <p role="status" className="page-feedback">
              {t("userAdded", { name: created })}
            </p>
            <div className="page-actions">
              <button
                type="button"
                className="page-button"
                onClick={() => setCreated("")}
              >
                {t("createAnotherUser")}
              </button>
            </div>
          </>
        ) : (
          <>
            <header>
              <h3>{t("aboutMe")}</h3>
              <p className="page-caption">{t("mandatoryInformation")}</p>
            </header>
            <div className="page-fields">
              <Field
                label={t("firstName")}
                error={translateError(t, errors.firstName?.message)}
              >
                <input
                  placeholder={t("exampleMark")}
                  {...register("firstName")}
                />
              </Field>
              <Field
                label={t("lastName")}
                error={translateError(t, errors.lastName?.message)}
              >
                <input
                  placeholder={t("exampleAli")}
                  {...register("lastName")}
                />
              </Field>
              <Field
                label={t("company")}
                error={translateError(t, errors.company?.message)}
              >
                <input
                  placeholder={t("exampleTeam")}
                  {...register("company")}
                />
              </Field>
              <Field
                label={t("emailAddress")}
                error={translateError(t, errors.email?.message)}
              >
                <input
                  type="email"
                  placeholder={t("exampleEmail")}
                  {...register("email")}
                />
              </Field>
              <Field
                label={t("password")}
                error={translateError(t, errors.password?.message)}
              >
                <input type="password" {...register("password")} />
              </Field>
              <Field
                label={t("repeatPassword")}
                error={translateError(t, errors.repeatPassword?.message)}
              >
                <input type="password" {...register("repeatPassword")} />
              </Field>
            </div>
            <div className="page-actions">
              <button className="page-button" type="submit">
                {t("createUser")}
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}
