import { useForm, Controller, SubmitHandler } from 'react-hook-form';
import { FormActions } from '@/shared/components/ui/form/FormActions.tsx';
import { GatewayValues } from '@/types/FormValues';
import { ChangeEvent } from 'react';
import { GatewayFormFields } from '@/data/GatewayFormFields.ts';

export function GatewayForm() {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<GatewayValues>({
    mode: 'onBlur',
    defaultValues: { gatewayName: '', gatewayKey: '' },
  });

  // Prefixing '_data' tells TypeScript that this parameter is intentionally unused, remove it later
  const onSubmit: SubmitHandler<GatewayValues> = (_data) => {
    //TODO: Add actual submission
    // console.log('Gateway:', data);
  };

  return (
    <form
      //ESLint doesn't allow to pass a promise to an event handler, so wrap it in a sync function and use void to ignore the promise.
      onSubmit={(e: ChangeEvent<HTMLFormElement>) => {
        e.preventDefault();
        void handleSubmit(onSubmit)(e);
      }}
      className="pt-10"
    >
      <div className="flex flex-col gap-y-2 lg:gap-y-3">
        {GatewayFormFields.map(({ name, label, Component, placeholder }) => (
          <Controller
            key={name}
            name={name}
            control={control}
            rules={{
              required: `${label} is required`,
              minLength: { value: 3, message: 'At least 3 characters' },
            }}
            render={({ field }) => (
              <Component
                id={field.name}
                label={label}
                value={field.value}
                placeholder={placeholder}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={errors[name]?.message}
              />
            )}
          />
        ))}
      </div>
      <FormActions canSubmit={isValid} isSubmitting={isSubmitting} submitLabel="Add gateway" />
    </form>
  );
}
