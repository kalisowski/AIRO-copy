import { Label } from '@/shared/components/ui/input/shadcn-components/label.tsx';
import { Textarea } from '@/shared/components/ui/input/shadcn-components/textarea.tsx';
import { FieldProps } from '@/types/FieldProps';
import { ChangeEvent } from 'react';

function TextAreaField({
  id,
  label,
  placeholder = '',
  value,
  onChange,
  onBlur,
  error,
}: FieldProps) {
  return (
    <div className="w-full">
      <Label htmlFor={id}>{label}</Label>
      <Textarea
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
          onChange(e.target.value);
        }}
        onBlur={onBlur}
        aria-invalid={!!error}
      />
      {error && <div className="text-danger mt-1 text-sm">{error}</div>}
    </div>
  );
}

export default TextAreaField;
