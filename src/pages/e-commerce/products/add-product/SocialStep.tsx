import { useFormContext } from "react-hook-form";
import { Field } from "@/component/PageForm";
import type { ProductValues } from "@/type/product";

export function SocialStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<ProductValues>();
  return (
    <>
      <h2>Social</h2>
      <div className="page-fields">
        <Field label="Facebook Account" error={errors.facebook?.message}>
          <input placeholder="@warner" {...register("facebook")} />
        </Field>
        <Field label="Instagram Account" error={errors.instagram?.message}>
          <input placeholder="@warner" {...register("instagram")} />
        </Field>
        <Field label="LinkedIn Account" error={errors.linkedin?.message}>
          <input placeholder="@warner" {...register("linkedin")} />
        </Field>
        <Field label="Dribble Account" error={errors.dribble?.message}>
          <input placeholder="@warner" {...register("dribble")} />
        </Field>
        <Field label="Behance Account" error={errors.behance?.message}>
          <input placeholder="@warner" {...register("behance")} />
        </Field>
        <Field label="UI8 Account" error={errors.ui8?.message}>
          <input placeholder="@warner" {...register("ui8")} />
        </Field>
      </div>
    </>
  );
}
