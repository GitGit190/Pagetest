import { useTranslation } from "react-i18next";
import * as Radix from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import type { Ref } from "react";
import {
  useController,
  type FieldValues,
  type UseControllerProps,
} from "react-hook-form";

type Options = readonly (string | { value: string; label: string; lang?: string })[];

type SelectProps = {
  options: Options;
  value: string;
  onValueChange: (value: string) => void;
  name?: string;
  disabled?: boolean;
  placeholder?: string;
  "aria-label"?: string;
  "aria-invalid"?: boolean;
  onBlur?: () => void;
  ref?: Ref<HTMLButtonElement>;
};

export function Select({
  options,
  value,
  name,
  disabled,
  placeholder,
  onValueChange,
  ...trigger
}: SelectProps) {
  const { t } = useTranslation();
  return (
    <Radix.Root
      name={name}
      value={value}
      disabled={disabled}
      onValueChange={onValueChange}
    >
      <Radix.Trigger className="select-trigger" {...trigger}>
        <Radix.Value
          placeholder={
            <span className="text-text-muted">
              {placeholder ?? t("selectAnOption")}
            </span>
          }
        />
        <Radix.Icon asChild>
          <ChevronDown size={16} aria-hidden="true" />
        </Radix.Icon>
      </Radix.Trigger>
      <Radix.Portal>
        <Radix.Content
          position="popper"
          sideOffset={4}
          collisionPadding={8}
          className="select-content"
        >
          <Radix.Viewport className="p-1">
            {options.map((option) => {
              const { value, label, lang } =
                typeof option === "string"
                  ? { value: option, label: option }
                  : option;
              return (
                <Radix.Item key={value} value={value} className="select-item">
                  <Radix.ItemText>
                    {lang ? <span lang={lang}>{label}</span> : label}
                  </Radix.ItemText>
                  <Radix.ItemIndicator>
                    <Check size={15} aria-hidden="true" />
                  </Radix.ItemIndicator>
                </Radix.Item>
              );
            })}
          </Radix.Viewport>
        </Radix.Content>
      </Radix.Portal>
    </Radix.Root>
  );
}

export function FormSelect<T extends FieldValues>({
  control,
  name,
  options,
  placeholder,
}: Pick<UseControllerProps<T>, "control" | "name"> &
  Pick<SelectProps, "options" | "placeholder">) {
  const { field, fieldState } = useController({ control, name });
  return (
    <Select
      name={name}
      ref={field.ref}
      value={field.value ?? ""}
      options={options}
      placeholder={placeholder}
      onValueChange={field.onChange}
      onBlur={field.onBlur}
      aria-invalid={fieldState.invalid}
    />
  );
}
