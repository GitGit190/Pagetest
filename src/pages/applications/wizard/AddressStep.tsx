import { FormSelect } from "@/component/Select";
import { useFormContext } from "react-hook-form";
import { Field } from "@/component/PageForm";
import type { WizardValues } from "./wizardForm";

export function AddressStep() {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<WizardValues>();
  return (
    <>
      <header>
        <h2>Are you living in nice area?</h2>
        <p>
          One thing I love about the later sunsets is the chance to go for a
          walk through the neighborhood woods before dinner
        </p>
      </header>
      <div className="page-fields">
        <Field label="Street name" error={errors.street?.message}>
          <input placeholder="Soft" {...register("street")} />
        </Field>
        <Field label="Street no">
          <input placeholder="197" {...register("streetNumber")} />
        </Field>
        <Field label="City" error={errors.city?.message}>
          <input placeholder="Berlin" {...register("city")} />
        </Field>
        <Field label="Country">
          <FormSelect
            control={control}
            name="country"
            options={[
              "Germany",
              "France",
              "United Kingdom",
              "United States",
              "Vietnam",
            ]}
          />
        </Field>
      </div>
    </>
  );
}
