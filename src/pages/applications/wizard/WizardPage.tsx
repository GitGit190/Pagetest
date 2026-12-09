import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState, type FormEvent } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { StepIndicator } from "@/component/StepIndicator";
import { AboutStep } from "./AboutStep";
import { AccountStep } from "./AccountStep";
import { AddressStep } from "./AddressStep";
import { wizardSchema, type WizardValues } from "./wizardForm";
import "./WizardPage.css";

export default function WizardPage() {
  const { step } = useParams();
  const navigate = useNavigate();
  const [complete, setComplete] = useState(false);
  const [photo, setPhoto] = useState("");
  const form = useForm<WizardValues>({
    resolver: zodResolver(wizardSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      birthday: "",
      profileCity: "",
      postalCode: "",
      interests: ["Design-0"],
      street: "",
      streetNumber: "",
      city: "",
      country: "Germany",
    },
  });
  useEffect(
    () => () => {
      if (photo) URL.revokeObjectURL(photo);
    },
    [photo],
  );

  if (step !== "about" && step !== "account" && step !== "address") {
    return <Navigate replace to="/apps/wizard/about" />;
  }

  async function next(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === "about") {
      if (
        await form.trigger(["firstName", "lastName", "email", "postalCode"], {
          shouldFocus: true,
        })
      ) {
        setComplete(false);
        navigate("/apps/wizard/account");
      }
    } else if (step === "account") {
      if (await form.trigger("interests", { shouldFocus: true })) {
        setComplete(false);
        navigate("/apps/wizard/address");
      }
    } else {
      await form.handleSubmit(
        () => setComplete(true),
        (errors) => {
          if (
            errors.firstName ||
            errors.lastName ||
            errors.email ||
            errors.postalCode
          )
            navigate("/apps/wizard/about");
          else if (errors.interests) navigate("/apps/wizard/account");
        },
      )();
    }
  }

  return (
    <div className="page-stack wizard-shell">
      <StepIndicator
        connected
        labels={["About", "Account", "Address"]}
        active={["about", "account", "address"].indexOf(step)}
      />
      {complete && step === "address" ? (
        <section className="page-panel wizard-card">
          <p role="status">Profile completed.</p>
          <Link className="page-button" to="/profile">
            View profile
          </Link>
        </section>
      ) : (
        <FormProvider {...form}>
          <form
            className="page-panel page-form wizard-card"
            noValidate
            onSubmit={next}
          >
            {step === "about" && (
              <AboutStep
                photo={photo}
                onPhotoChange={(file) => setPhoto(URL.createObjectURL(file))}
              />
            )}
            {step === "account" && <AccountStep />}
            {step === "address" && <AddressStep />}
            <div className="page-actions">
              <button type="submit" className="page-button">
                {step === "address" ? "Send" : "Next"}
              </button>
            </div>
          </form>
        </FormProvider>
      )}
    </div>
  );
}
