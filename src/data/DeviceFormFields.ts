import { FieldConfig } from '@/types/FieldConfig';
import { DeviceValues } from '@/types/FormValues';
import InputField from '@/shared/components/ui/input/InputField.tsx';
import { ComponentType } from 'react';
import { FieldProps } from '@/types/FieldProps';
import SelectField from '@/shared/components/ui/input/SelectField.tsx';
import LocationField from '@/shared/components/ui/input/locationField.tsx';

export const DeviceFormFields: FieldConfig<keyof DeviceValues>[] = [
  {
    name: 'deviceName',
    label: `Device’s name`,
    Component: InputField as ComponentType<FieldProps>,
    placeholder: 'Type name…',
  },
  {
    name: 'deviceDescription',
    label: `Description`,
    Component: InputField as ComponentType<FieldProps>,
    placeholder: 'Type description…',
  },
  {
    name: 'deviceGateway',
    label: 'Gateway',
    Component: SelectField as ComponentType<FieldProps>,
    placeholder: 'Choose gateway…',
    extraProps: {
      options: [
        { value: 'gateway1', label: 'Gateway 1' },
        { value: 'gateway2', label: 'Gateway 2' },
        { value: 'gateway3', label: 'Gateway 3' },
      ],
      disabled: true,
    },
  },
  {
    name: 'deviceLocation',
    label: `Location`,
    Component: LocationField as ComponentType<FieldProps>,
    placeholder: 'Type location…',
  },
];
