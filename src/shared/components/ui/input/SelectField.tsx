import { Label } from '@/shared/components/ui/input/shadcn-components/label.tsx';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/input/shadcn-components/select.tsx';
import { FieldProps } from '@/types/FieldProps';

export interface SelectBasicProps extends FieldProps {
  options: { value: string; label: string }[];
}

function SelectField({ label, options, value, onChange, placeholder, disabled }: SelectBasicProps) {
  const handleChange = (val: string) => {
    onChange(val);
  };

  return (
    <div className="w-full">
      <Label>{label}</Label>
      <Select value={disabled ? '' : value} onValueChange={handleChange}>
        <SelectTrigger className="w-full" disabled={disabled}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

export default SelectField;
