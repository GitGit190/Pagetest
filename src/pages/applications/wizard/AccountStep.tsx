import UserIcon from "@/assets/user.svg?react";
import { useFormContext } from "react-hook-form";
import type { WizardValues } from "./wizardForm";

const choices = [
  "Design",
  "Develop",
  "Code",
  "Design",
  "Develop",
  "Code",
  "Design",
  "Develop",
  "Code",
];

export function AccountStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<WizardValues>();
  return (
    <>
      <header>
        <h2>What are you doing? (checkboxes)</h2>
        <p>
          Give us more detail about you. What do you enjoy doing in your spare
          time?
        </p>
      </header>
      <fieldset className="wizard-choices">
        <legend className="sr-only">Interests</legend>
        {choices.map((choice, index) => (
          <label className="wizard-choice" key={index}>
            <input
              className="sr-only"
              type="checkbox"
              value={choice + "-" + index}
              {...register("interests")}
            />
            <span>
              <UserIcon aria-hidden="true" />
            </span>
            {choice}
            <small className="sr-only"> option {index + 1}</small>
          </label>
        ))}
      </fieldset>
      {errors.interests && <p role="alert">{errors.interests.message}</p>}
    </>
  );
}
