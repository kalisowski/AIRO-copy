import { useMapContext } from '@/app/providers/map/mapContext';
import DataFormatTabs from '@/components/form/DataFormatTabs.tsx';
import { submitDevice } from '@/components/form/utils/submitDevice.tsx';
import { DeviceFormFields } from '@/data/DeviceFormFields.ts';
import { DataFormatTopicKey } from '@/enum/TopicKeys.ts';
import { useUser } from '@/features/authentication/hooks/useUser';
import { FormActions } from '@/shared/components/ui/form/FormActions';
import { DeviceValues } from '@/types/FormValues';
import { ChangeEvent, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

export function DeviceForm() {
  const { user } = useUser();
  const { map } = useMapContext();
  const {
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<DeviceValues>({
    mode: 'onBlur',
    defaultValues: {
      deviceName: '',
      deviceDescription: '',
      deviceGateway: 'gateway1',
      deviceLocation: '',
      latitude: 0,
      longitude: 0,
    },
  });

  const [formatType, setFormatType] = useState<DataFormatTopicKey>(
    DataFormatTopicKey.JSON_VALUE_TAB,
  );

  const onSubmit = (values: DeviceValues) => {
    void submitDevice(values, formatType, user?.uid ?? '');
    if (map) {
      map.flyTo([values.latitude, values.longitude], 15);
    }
  };

  return (
    <form
      onSubmit={(e: ChangeEvent<HTMLFormElement>) => {
        e.preventDefault();
        void handleSubmit(onSubmit)(e);
      }}
      className="pt-10"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="space-y-2 lg:space-y-3">
          {DeviceFormFields.map(({ name, label, Component, placeholder, extraProps }) => (
            <Controller
              key={name}
              name={name}
              control={control}
              rules={{
                required: `${label} is required`,
                minLength: { value: 3, message: 'At least 3 characters' },
              }}
              render={({ field }) => {
                const extra =
                  name === 'deviceLocation'
                    ? {
                        onLocate: (lat: number, lng: number) => {
                          setValue('latitude', lat, { shouldValidate: true });
                          setValue('longitude', lng, { shouldValidate: true });
                        },
                      }
                    : {};
                return (
                  <Component
                    id={field.name}
                    label={label}
                    value={String(field.value)}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    error={errors[name]?.message}
                    {...(placeholder ? { placeholder } : {})}
                    {...(extraProps ?? {})}
                    {...extra}
                  />
                );
              }}
            />
          ))}
        </div>
        <div>
          <DataFormatTabs value={formatType} onChange={setFormatType} />
        </div>
      </div>
      <FormActions canSubmit={isValid} isSubmitting={isSubmitting} submitLabel="Add device" />
    </form>
  );
}
