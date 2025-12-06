import type { ComponentType } from 'react';
import type { FieldProps } from '@/types/FieldProps';
import SelectField from '@/shared/components/ui/input/SelectField.tsx';
import { Controller, useForm } from 'react-hook-form';
import { DeviceValues } from '@/types/FormValues';
import { FieldConfig } from '@/types/FieldConfig';

const JsonFormatFieldsData: FieldConfig<keyof DeviceValues>[] = [
  {
    name: 'metricsToTrack',
    label: 'Metrics to be tracked',
    Component: SelectField as ComponentType<FieldProps>,
    placeholder: 'Select metrics',
    extraProps: {
      options: [
        { value: 'metric1', label: 'Metric 1' },
        { value: 'metric2', label: 'Metric 2' },
        { value: 'metric3', label: 'Metric 3' },
      ],
      disabled: true,
    },
  },
  {
    name: 'metricsPublic',
    label: 'Public metrics',
    Component: SelectField as ComponentType<FieldProps>,
    placeholder: 'Select metrics',
    extraProps: {
      options: [
        { value: 'metric1', label: 'Metric 1' },
        { value: 'metric2', label: 'Metric 2' },
        { value: 'metric3', label: 'Metric 3' },
      ],
      disabled: true,
    },
  },
];

export function JsonFormatFields() {
  const {
    control,
    formState: { errors },
  } = useForm<DeviceValues>({
    mode: 'onBlur',
    defaultValues: {
      metricsToTrack: 'metric1',
      metricsPublic: 'metric1',
    },
  });

  return (
    <>
      {JsonFormatFieldsData.map(({ name, label, placeholder, extraProps, Component }) => (
        <Controller
          key={name}
          name={name}
          control={control}
          render={({ field }) => (
            <Component
              id={field.name}
              label={label}
              value={String(field.value)}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={errors[name]?.message}
              {...(placeholder ? { placeholder } : {})}
              {...(extraProps ?? {})}
            />
          )}
        />
      ))}
    </>
  );
}
