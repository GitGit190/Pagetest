import { Pencil } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { Field } from "@/component/PageForm";
import type { WizardValues } from "./wizardForm";

export function AboutStep({
  photo,
  onPhotoChange,
}: {
  photo: string;
  onPhotoChange: (file: File) => void;
}) {
  const {
    register,
    formState: { errors },
  } = useFormContext<WizardValues>();
  return (
    <>
      <header>
        <h2>Let’s start with the basic information</h2>
        <p>
          Let us know your name and email address. Use an address you don’t mind
          other users contacting you at.
        </p>
      </header>
      <div className="wizard-photo">
        <label>
          <img
            src={photo || import.meta.env.BASE_URL + "product-avatars/10.png"}
            alt=""
          />
          <span>
            <Pencil aria-hidden="true" size={14} />
          </span>
          <input
            className="sr-only"
            aria-label="Change profile photo"
            type="file"
            accept="image/*"
            onChange={(event) => {
              const file = event.currentTarget.files?.[0];
              if (file?.type.startsWith("image/")) onPhotoChange(file);
            }}
          />
        </label>
        <div>
          <strong>Profile photo</strong>
          <p>This will be displayed on your profile.</p>
        </div>
      </div>
      <div className="page-fields">
        <Field label="First name" error={errors.firstName?.message}>
          <input
            placeholder="Kame"
            autoComplete="given-name"
            {...register("firstName")}
          />
        </Field>
        <Field label="Last name" error={errors.lastName?.message}>
          <input
            placeholder="Williamson"
            autoComplete="family-name"
            {...register("lastName")}
          />
        </Field>
        <Field label="Email Address" error={errors.email?.message}>
          <input
            type="email"
            placeholder="kamewilliamson@gmail.com"
            autoComplete="email"
            {...register("email")}
          />
        </Field>
        <Field label="Date of Birth">
          <input type="date" autoComplete="bday" {...register("birthday")} />
        </Field>
        <Field label="City">
          <input placeholder="Berlin, Germany" {...register("profileCity")} />
        </Field>
        <Field label="Postal code" error={errors.postalCode?.message}>
          <input
            placeholder="87532"
            autoComplete="postal-code"
            {...register("postalCode")}
          />
        </Field>
      </div>
    </>
  );
}
