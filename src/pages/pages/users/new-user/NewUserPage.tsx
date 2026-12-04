import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Field } from "../../../../component/PageForm";
import "./NewUserPage.css";

const userSchema = z
  .object({
    firstName: z.string().trim().min(1, "Enter a first name."),
    lastName: z.string().trim().min(1, "Enter a last name."),
    company: z.string(),
    email: z.email("Enter a valid email address."),
    password: z.string().min(8, "Use at least eight characters."),
    repeatPassword: z.string(),
  })
  .refine((values) => values.password === values.repeatPassword, {
    path: ["repeatPassword"],
    message: "Passwords do not match.",
  });

type UserValues = z.infer<typeof userSchema>;

export default function NewUserPage() {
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
          User Info
        </li>
        <li>
          <span aria-hidden="true" />
          Address
        </li>
        <li>
          <span aria-hidden="true" />
          Socials
        </li>
        <li>
          <span aria-hidden="true" />
          Profile
        </li>
      </ol>
      <form
        className="page-panel page-form new-user-form"
        noValidate
        onSubmit={handleSubmit(createUser)}
      >
        {created ? (
          <>
            <h2 className="section-heading">User created</h2>
            <p role="status" className="page-feedback">
              {created} was added in this demo.
            </p>
            <div className="page-actions">
              <button
                type="button"
                className="page-button"
                onClick={() => setCreated("")}
              >
                Create another user
              </button>
            </div>
          </>
        ) : (
          <>
            <header>
              <h3>About me</h3>
              <p className="page-caption">Mandatory information</p>
            </header>
            <div className="page-fields">
              <Field label="First name" error={errors.firstName?.message}>
                <input placeholder="eg. Mark" {...register("firstName")} />
              </Field>
              <Field label="Last Name" error={errors.lastName?.message}>
                <input placeholder="eg. Ali" {...register("lastName")} />
              </Field>
              <Field label="Company" error={errors.company?.message}>
                <input placeholder="eg. TeamUI" {...register("company")} />
              </Field>
              <Field label="Email Address" error={errors.email?.message}>
                <input
                  type="email"
                  placeholder="eg. team@gmail.com"
                  {...register("email")}
                />
              </Field>
              <Field label="Password" error={errors.password?.message}>
                <input type="password" {...register("password")} />
              </Field>
              <Field
                label="Repeat password"
                error={errors.repeatPassword?.message}
              >
                <input type="password" {...register("repeatPassword")} />
              </Field>
            </div>
            <div className="page-actions">
              <button className="page-button" type="submit">
                Create user
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}
