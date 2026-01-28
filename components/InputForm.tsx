import { Controller, FieldValues, Path, UseFormReturn } from "react-hook-form";
import { Input } from "./ui/input";
import { Field, FieldError, FieldLabel } from "./ui/field";

interface Props<T extends FieldValues> {
  form: UseFormReturn<T>;
  name: Path<T>;
  label: string;
  type?: string;
  placeholder?: string;
  disabled?: boolean;
  rightSection?: React.ReactNode;
  onCustomChange?: (value: string) => void;
}

export default function InputForm<T extends FieldValues>({
  form,
  name,
  label,
  type = "text",
  placeholder,
  disabled,
  rightSection,
  onCustomChange,
}: Props<T>) {
  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <div className="flex justify-between">
            <FieldLabel className="text-black shrink-0 mr-4">
              {label}
            </FieldLabel>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </div>
          <div className="flex gap-2">
            <Input
              {...field}
              type={type}
              placeholder={placeholder}
              autoComplete="off"
              value={field.value || ""}
              disabled={disabled}
              onChange={(e) => {
                field.onChange(e);
                onCustomChange?.(e.target.value);
              }}
              className={rightSection ? "flex-1" : ""}
            />
            {rightSection}
          </div>
        </Field>
      )}
    />
  );
}
