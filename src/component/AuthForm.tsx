import { Trans, useTranslation } from "react-i18next";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import GoogleIcon from "../assets/googlee.svg?react";
import { useUser } from "../context/UserContext";
import "./AuthForm.css";

type Values = {
  name: string;
  email: string;
  password: string;
};

const copy = {
  signup: {
    title: "signup.title",
    description: "signup.description",
    action: "signup.action",
    success: "signup.success",
  },
  login: {
    title: "login.title",
    description: "login.description",
    action: "login.action",
    success: "login.success",
  },
  reset: {
    title: "reset.title",
    description: "reset.description",
    action: "reset.action",
    success: "reset.success",
  },
};

export function AuthForm({ mode }: { mode: keyof typeof copy }) {
  const { t } = useTranslation("auth");
  const signup = mode === "signup";
  const login = mode === "login";
  const { title, description, action, success } = copy[mode];
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [signInError, setSignInError] = useState("");
  const { signIn } = useUser();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>();

  function submit(values: Values) {
    setSignInError("");
    if (login) {
      try {
        signIn(values.email.trim());
        navigate("/dashboard", { replace: true });
      } catch {
        setSignInError("validation.couldNotStartTheDemoSessionPlease");
      }
      return;
    }
    reset();
    setShowPassword(false);
    setMessage(success);
  }

  return (
    <form
      className="page-form auth-form"
      data-mode={mode}
      onSubmit={handleSubmit(submit, () => {
        setMessage("");
        setSignInError("");
      })}
      noValidate
    >
      <header>
        <h1>{t(title)}</h1>
        <p>{t(description)}</p>
      </header>

      {signup && (
        <div className="auth-field">
          <label className="sr-only" htmlFor="auth-name">
            {t("fullName")}
          </label>
          <input
            id="auth-name"
            autoComplete="name"
            placeholder={t("fullName")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "auth-name-error" : undefined}
            {...register("name", {
              validate: (value) =>
                Boolean(value.trim()) || "validation.enterYourName",
            })}
          />
          {errors.name && (
            <small id="auth-name-error">
              {errors.name.message && t(errors.name.message)}
            </small>
          )}
        </div>
      )}

      <div className="auth-field">
        <label className={signup ? "sr-only" : undefined} htmlFor="auth-email">
          {signup ? t("emailAddress") : t("email")}
        </label>
        <input
          id="auth-email"
          type="email"
          autoComplete="email"
          placeholder={signup ? t("emailAddress") : t("enterYourEmail")}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "auth-email-error" : undefined}
          {...register("email", {
            required: "validation.enterYourEmail",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "validation.enterAValidEmailAddress",
            },
          })}
        />
        {errors.email && (
          <small id="auth-email-error">
            {errors.email.message && t(errors.email.message)}
          </small>
        )}
      </div>

      {(signup || login) && (
        <div className="auth-field">
          <label
            className={signup ? "sr-only" : undefined}
            htmlFor="auth-password"
          >
            {t("password")}
          </label>
          <div className={signup ? "auth-password" : undefined}>
            <input
              id="auth-password"
              autoComplete={login ? "current-password" : "new-password"}
              type={signup && showPassword ? "text" : "password"}
              placeholder={login ? "••••••••••••" : t("password")}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "auth-password-error" : undefined
              }
              {...register("password", {
                required: "validation.enterYourPassword",
                minLength: signup
                  ? { value: 8, message: "validation.useAtLeast8Characters" }
                  : undefined,
              })}
            />
            {signup && (
              <button
                type="button"
                aria-label={
                  showPassword ? t("hidePassword") : t("showPassword")
                }
                aria-controls="auth-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            )}
          </div>
          {errors.password && (
            <small id="auth-password-error">
              {errors.password.message && t(errors.password.message)}
            </small>
          )}
        </div>
      )}

      {login && (
        <Link className="page-link auth-forgot" to="/auth/forgot-password">
          {t("forgotPassword")}
        </Link>
      )}

      {signup && (
        <p className="auth-terms">
          <Trans ns="auth" i18nKey="terms" components={{ accent: <span /> }} />
        </p>
      )}

      <button
        type="submit"
        className="page-button auth-submit"
        disabled={isSubmitting}
      >
        {login && isSubmitting ? t("signingIn") : t(action)}
      </button>

      {signInError && (
        <p className="page-feedback" role="alert">
          {t(signInError)}
        </p>
      )}
      {login && (
        <>
          <button
            type="button"
            className="auth-social"
            onClick={() =>
              setMessage("validation.googleSignInIsUnavailableInThis")
            }
          >
            <GoogleIcon aria-hidden="true" />
            {t("signInWithGoogle")}
          </button>
          <button
            type="button"
            className="auth-social"
            onClick={() =>
              setMessage("validation.facebookSignInIsUnavailableInThis")
            }
          >
            <span className="auth-facebook" aria-hidden="true">
              f
            </span>
            {t("signInWithFacebook")}
          </button>
        </>
      )}

      {message && (
        <p className="page-feedback" role="status">
          {t(message)}
        </p>
      )}

      <p className="auth-footer">
        {signup && t("alreadyMember") + " "}
        {login && t("noAccount") + " "}
        <Link
          className="page-link"
          to={login ? "/auth/signup" : "/auth/sign-in"}
        >
          {mode === "reset"
            ? t("backToLogin")
            : signup
              ? t("signIn")
              : t("signUp")}
        </Link>
      </p>
    </form>
  );
}
