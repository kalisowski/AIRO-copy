import { DeviceValues } from '@/types/FormValues';
import { ComponentType } from 'react';
import { FieldProps } from '@/types/FieldProps';

export interface FieldConfig<K extends keyof DeviceValues> {
  name: K;
  label: string;
  Component: ComponentType<FieldProps & Record<string, unknown>>;
  placeholder?: string;
  extraProps?: Record<string, unknown>;
}
