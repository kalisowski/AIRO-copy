import { addDevice } from '@/features/devices/api/firestore';
import { toast } from 'sonner';
import type { DeviceValues } from '@/types/FormValues';
import type { DataFormatTopicKey } from '@/enum/TopicKeys';
import { ToastText } from '@/shared/components/ui/ToastText.tsx';
import { createDevicePayload } from '@/features/devices/utils/createDevicePayload.ts';
import type { DeviceType } from '@/features/devices/types/DeviceType';

export async function submitDevice(
  values: DeviceValues,
  formatType: DataFormatTopicKey,
  userUid: string,
) {
  const payload: Omit<DeviceType, 'id'> = createDevicePayload(values, formatType, userUid);

  try {
    await addDevice(payload);
    toast.success(<ToastText reaction="Success!" text="The device was added." />, {
      unstyled: true,
      classNames: {
        toast: 'flex items-center rounded-xs bg-primary-light w-full p-4 text-white-bright',
      },
    });
  } catch (err) {
    console.error('Failed to save device:', err);
    toast.error(<ToastText reaction="Oops!" text="The device wasn’t added. Try again." />, {
      unstyled: true,
      classNames: {
        toast: 'flex items-center rounded-xs whitespace-nowrap bg-secondary p-4 text-white-bright',
        actionButton:
          'bg-background-default rounded-xs py-2.5 px-6 ml-6 font-source font-semibold text-base',
      },
      action: {
        label: 'Try again',
        onClick: () => {
          void submitDevice(values, formatType, userUid);
        },
      },
    });
  }
}
