import {
  UseFormRegister,
  FieldValues,
  FieldErrors,
  UseFormSetValue,
  Path,
} from "react-hook-form";
import { useFormContent } from "../../../hooks/use-form-content";

interface Props<T extends FieldValues> {
  register: UseFormRegister<T>;
  setValue: UseFormSetValue<T>;
  errors: FieldErrors<T>;
  value: string;
}

export function FormContent<T extends FieldValues>({
  register,
  setValue,
  errors,
  value,
}: Props<T>) {
  const fieldName: Path<T> = "content" as Path<T>;
  const { textareaRef, handleKeyDown, handleChange } = useFormContent(
    setValue,
    fieldName,
    value,
  );

  return (
    <div className="grid gap-1">
      <label
        htmlFor="suggestion"
        className="block text-sm font-medium text-gray-700"
      >
        Conteúdo *
      </label>
      <textarea
        {...register(fieldName)}
        ref={textareaRef}
        id={fieldName}
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
        placeholder="Digite o conteúdo"
        rows={4}
        value={value}
        onKeyDown={(event) => handleKeyDown(event, value)}
        onChange={handleChange}
      />
      {errors.content && (
        <span className="text-sm text-red-500">
          {errors.content?.message as string}
        </span>
      )}
    </div>
  );
}
