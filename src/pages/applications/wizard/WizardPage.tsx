import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { z } from "zod";
import { Field, UploadField } from "../../../component/PageForm";
import { StepIndicator } from "../../../component/StepIndicator";
import "./WizardPage.css";

const schema = z.object({
  firstName: z.string().trim().min(1, "Enter your first name."),
  lastName: z.string().trim().min(1, "Enter your last name."),
  email: z.email("Enter a valid email address."),
  interests: z.array(z.string()).min(1, "Select at least one interest."),
  address: z.string().trim().min(1, "Enter your address."),
  city: z.string().trim().min(1, "Enter your city."),
  postalCode: z.string().trim().min(1, "Enter your postal code."),
});

type WizardValues = z.infer<typeof schema>;

const steps = [
  {
    path: "about",
    label: "About",
    title: "Let’s start with the basic information",
    description:
      "Let us know your name and email address. Use an address you don’t mind other users contacting you at.",
    fields: ["firstName", "lastName", "email"],
  },
  {
    path: "account",
    label: "Account",
    title: "What are you doing?",
    description:
      "Give us more detail about you. What do you enjoy doing in your spare time?",
    fields: ["interests"],
  },
  {
    path: "address",
    label: "Address",
    title: "Are you living in nice area?",
    description: "Tell us a bit more about where you live.",
    fields: ["address", "city", "postalCode"],
  },
] satisfies {
  path: string;
  label: string;
  title: string;
  description: string;
  fields: FieldPath<WizardValues>[];
}[];

const fieldLabels: Record<
  Exclude<FieldPath<WizardValues>, "interests">,
  string
> = {
  firstName: "First name",
  lastName: "Last name",
  email: "Email address",
  address: "Street address",
  city: "City",
  postalCode: "Postal code",
};

const interests = ["Design", "Code", "Develop", "Photography"];

// Wizard hồ sơ với ba bước có URL riêng.
export default function WizardPage() {
  const { step } = useParams();
  const navigate = useNavigate();
  const [complete, setComplete] = useState(false);
  const [photo, setPhoto] = useState<File>();
  const {
    register,
    trigger,
    formState: { errors },
  } = useForm<WizardValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      interests: [],
      address: "",
      city: "",
      postalCode: "",
    },
  });

  const index = steps.findIndex((item) => item.path === step);
  const current = steps[index];
  const last = index === steps.length - 1;

  if (!current) return <Navigate replace to="/apps/wizard/about" />;

  async function next() {
    if (!(await trigger(current.fields, { shouldFocus: true }))) return;
    if (!last) {
      navigate("/apps/wizard/" + steps[index + 1].path);
      return;
    }
    for (const item of steps.slice(0, -1)) {
      if (!(await trigger(item.fields))) {
        navigate("/apps/wizard/" + item.path);
        return;
      }
    }
    setComplete(true);
  }

  return (
    <div className="page-stack wizard-shell">
      {/* Card của bước About, Account hoặc Address. */}
      <form
        className="page-panel page-form wizard-card"
        data-step={current.path}
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          void next();
        }}
      >
        <StepIndicator
          labels={steps.map(({ label }) => label)}
          active={index}
        />
        {complete ? (
          <>
            <p className="page-feedback" role="status">
              Profile completed.
            </p>
            <Link className="page-button" to="/profile">
              View profile
            </Link>
          </>
        ) : (
          <>
            <header>
              <h2 className="section-heading">{current.title}</h2>
              <p className="page-caption">{current.description}</p>
            </header>
            {current.path === "account" ? (
              <fieldset className="page-fields">
                <legend>Interests</legend>
                {interests.map((interest) => (
                  <label className="wizard-choice" key={interest}>
                    <input
                      type="checkbox"
                      value={interest}
                      {...register("interests")}
                    />
                    {interest}
                  </label>
                ))}
                {errors.interests && (
                  <p role="alert">{errors.interests.message}</p>
                )}
              </fieldset>
            ) : (
              <div className="page-fields">
                {current.fields.map(
                  (name) =>
                    name !== "interests" && (
                      <Field
                        key={name}
                        label={fieldLabels[name]}
                        error={errors[name]?.message}
                      >
                        <input
                          type={name === "email" ? "email" : "text"}
                          {...register(name)}
                        />
                      </Field>
                    ),
                )}
              </div>
            )}
            {current.path === "about" && (
              <UploadField
                title={photo?.name ?? "Profile photo"}
                accept="image/*"
                onSelect={setPhoto}
              />
            )}
            <div className="page-actions">
              {index > 0 && (
                <Link
                  className="page-button"
                  data-variant="outline"
                  to={"/apps/wizard/" + steps[index - 1].path}
                >
                  Back
                </Link>
              )}
              <button className="page-button" type="submit">
                {last ? "Finish" : "Next"}
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}
