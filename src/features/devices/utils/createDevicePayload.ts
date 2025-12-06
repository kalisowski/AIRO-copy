import { DataFormatTopicKey } from '@/enum/TopicKeys.ts';
import { DeviceType } from '@/features/devices/types/DeviceType';
import { DeviceValues } from '@/types/FormValues';

export function createDevicePayload(
  values: DeviceValues,
  formatType: DataFormatTopicKey,
  userUid: string,
): Omit<DeviceType, 'id'> {
  return {
    name: values.deviceName,
    description: values.deviceDescription,
    gatewayId: values.deviceGateway,
    location: {
      address: values.deviceLocation,
      latitude: values.latitude,
      longitude: values.longitude,
    },
    dataFormat: formatType,
    metricsToBeTracked: '',
    publicMetrics: '',
    ownerUid: userUid,
  };
}
