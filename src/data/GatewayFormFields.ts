import { GatewayValues } from '@/types/FormValues';
import InputField from '@/shared/components/ui/input/InputField.tsx';
import TextAreaField from '@/shared/components/ui/input/TextAreaField.tsx';

export const GatewayFormFields: {
  name: keyof GatewayValues;
  label: string;
  Component: typeof InputField | typeof TextAreaField;
  placeholder: string;
}[] = [
  {
    name: 'gatewayName',
    label: `Gateway’s name`,
    Component: InputField,
    placeholder: 'Type name...',
  },
  {
    name: 'gatewayKey',
    label: `Key`,
    Component: TextAreaField,
    placeholder: 'Type key',
  },
];
