import { Input } from '@/shared/components/ui/input/shadcn-components/input.tsx';
import { Label } from '@/shared/components/ui/input/shadcn-components/label.tsx';
import { FieldProps } from '@/types/FieldProps';
import { ChangeEvent } from 'react';

function InputField({
  id,
  label,
  placeholder = '',
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
}: FieldProps) {
  return (
    <div className="w-full">
      <Label htmlFor={id}>{label}</Label>
      <Input
        type={type}
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          onChange(e.target.value);
        }}
        onBlur={onBlur}
        aria-invalid={!!error}
      />
      {error && <div className="text-danger mt-1 text-sm">{error}</div>}
    </div>
  );
}

export default InputField;
