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
    title: "Sign up",
    description: "Start your 30-day free trial.",
    action: "Get started",
    success: "Demo account created.",
  },
  login: {
    title: "Login",
    description: "Enter your email and password to open the local demo.",
    action: "Sign in",
    success: "Signed in to the demo.",
  },
  reset: {
    title: "Forgot password?",
    description: "No worries, we’ll send you reset instructions.",
    action: "Reset Password",
    success: "Password reset requested for this demo.",
  },
};

export function AuthForm({ mode }: { mode: keyof typeof copy }) {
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
        setSignInError("Could not start the demo session. Please try again.");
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
        <h1>{title}</h1>
        <p>{description}</p>
      </header>

      {signup && (
        <div className="auth-field">
          <label className="sr-only" htmlFor="auth-name">
            Full Name
          </label>
          <input
            id="auth-name"
            autoComplete="name"
            placeholder="Full Name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "auth-name-error" : undefined}
            {...register("name", {
              validate: (value) => Boolean(value.trim()) || "Enter your name.",
            })}
          />
          {errors.name && (
            <small id="auth-name-error">{errors.name.message}</small>
          )}
        </div>
      )}

      <div className="auth-field">
        <label className={signup ? "sr-only" : undefined} htmlFor="auth-email">
          {signup ? "Email Address" : "Email"}
        </label>
        <input
          id="auth-email"
          type="email"
          autoComplete="email"
          placeholder={signup ? "Email Address" : "Enter your email"}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "auth-email-error" : undefined}
          {...register("email", {
            required: "Enter your email.",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email address.",
            },
          })}
        />
        {errors.email && (
          <small id="auth-email-error">{errors.email.message}</small>
        )}
      </div>

      {(signup || login) && (
        <div className="auth-field">
          <label
            className={signup ? "sr-only" : undefined}
            htmlFor="auth-password"
          >
            Password
          </label>
          <div className={signup ? "auth-password" : undefined}>
            <input
              id="auth-password"
              autoComplete={login ? "current-password" : "new-password"}
              type={signup && showPassword ? "text" : "password"}
              placeholder={login ? "••••••••••••" : "Password"}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "auth-password-error" : undefined
              }
              {...register("password", {
                required: "Enter your password.",
                minLength: signup
                  ? { value: 8, message: "Use at least 8 characters." }
                  : undefined,
              })}
            />
            {signup && (
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-controls="auth-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            )}
          </div>
          {errors.password && (
            <small id="auth-password-error">{errors.password.message}</small>
          )}
        </div>
      )}

      {login && (
        <Link className="page-link auth-forgot" to="/auth/forgot-password">
          Forgot password
        </Link>
      )}

      {signup && (
        <p className="auth-terms">
          You are agreeing to the <span>Terms of Service</span>
          <br />
          and <span>Privacy Policy</span>
        </p>
      )}

      <button
        type="submit"
        className="page-button auth-submit"
        disabled={isSubmitting}
      >
        {login && isSubmitting ? "Signing in…" : action}
      </button>

      {signInError && (
        <p className="page-feedback" role="alert">
          {signInError}
        </p>
      )}
      {login && (
        <>
          <button
            type="button"
            className="auth-social"
            onClick={() =>
              setMessage("Google sign-in is unavailable in this demo.")
            }
          >
            <GoogleIcon aria-hidden="true" />
            Sign in with Google
          </button>
          <button
            type="button"
            className="auth-social"
            onClick={() =>
              setMessage("Facebook sign-in is unavailable in this demo.")
            }
          >
            <span className="auth-facebook" aria-hidden="true">
              f
            </span>
            Sign in with Facebook
          </button>
        </>
      )}

      {message && (
        <p className="page-feedback" role="status">
          {message}
        </p>
      )}

      <p className="auth-footer">
        {signup && "Already a member? "}
        {login && "Don’t have an account? "}
        <Link
          className="page-link"
          to={login ? "/auth/signup" : "/auth/sign-in"}
        >
          {mode === "reset" ? "Back to login" : signup ? "Sign in" : "Sign up"}
        </Link>
      </p>
    </form>
  );
}
