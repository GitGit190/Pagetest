import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import MoreIcon from "../../../../assets/more.svg?react";
import { Field } from "../../../../component/PageForm";
import "./SecurityPage.css";

const passwordSchema = z
  .object({
    current: z.string().min(1, "Enter your current password."),
    password: z
      .string()
      .min(8, "Use at least eight characters.")
      .regex(/\d/, "Include a number.")
      .regex(/[^a-zA-Z0-9\s]/, "Include a special character."),
    confirmation: z.string(),
  })
  .refine(({ password, current }) => password !== current, {
    path: ["password"],
    message: "Choose a different password.",
  })
  .refine(({ password, confirmation }) => password === confirmation, {
    path: ["confirmation"],
    message: "Passwords do not match.",
  });

const initialDevices = [
  "iPhone 11",
  "Galaxy S8",
  "Vivo Y21",
  "iPhone 12",
  "Samsung",
];
const requirements = [
  "Minimum 8 characters",
  "At least one special character",
  "At least one number",
  "Can’t be the same as a previous password",
];

export default function SecurityPage() {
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
      <h2>Security Setting</h2>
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
            <h3>Password</h3>
            <p className="page-caption max-w-[280px]">
              The Last Pass password generator creates random
passwords based on parameters set by you.
            </p>
          </header>
          <Field label="Current password" error={errors.current?.message}>
            <input
              type="password"
              autoComplete="current-password"
              placeholder="Current password"
              {...register("current")}
            />
          </Field>
          <Field label="New password" error={errors.password?.message}>
            <input
              type="password"
              autoComplete="new-password"
              placeholder="New password"
              {...register("password")}
            />
          </Field>
          <Field label="Confirm password" error={errors.confirmation?.message}>
            <input
              type="password"
              autoComplete="new-password"
              placeholder="Confirm password"
              {...register("confirmation")}
            />
          </Field>
          <div className="security-rules">
            <strong>Rules for password</strong>
            <p className="page-caption">
              To create a new password, you have to meet all of the following
              requirements.
            </p>
            <ul>
              {requirements.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </div>
          <div>
            <button type="submit" className="page-button">
              Update password
            </button>
          </div>
          {saved && (
            <p className="page-feedback" role="status">
              Demo password updated.
            </p>
          )}
        </form>

        {/* Danh sách thiết bị đang đăng nhập. */}
        <section className="page-panel security-devices">
          <header>
            <h3>Devices</h3>
            <p className="page-caption text-small">The Last Pass password generator creates random
passwords based on parameters set by you.</p>
          </header>
          <button
            type="button"
            className="page-button w-[177px] text-small font-normal"
            disabled={devices.length === 0}
            onClick={() => setDevices([])}
          >
            Sign out from all devices
          </button>
          <ul>
            {devices.map((device) => (
              <li key={device}>
                <span>
                  <p className="text-large">{device}</p>
                  <small>Recent session</small>
                </span>
                <button
                  type="button"
                  aria-label={"Sign out " + device}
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
              No active demo devices.
            </p>
          )}
          <button>
            Need help?
          </button>
        </section>
      </div>
    </div>
  );
}
