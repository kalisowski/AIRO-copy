import { DeviceType } from '@/features/devices/types/DeviceType';
import { GatewayType } from '@/features/devices/types/GatewayType';
import { DataFormatTopicKey } from '@/enum/TopicKeys.ts';

export const deviceList: DeviceType[] = [
  {
    name: 'Weather Sensor A1',
    description: 'A remote weather station monitoring temperature and humidity.',
    gatewayId: 'gw-123456',
    location: {
      address: '123 Rainy Street, Seattle, WA',
      latitude: 47.6062,
      longitude: 80.3321,
    },
    dataFormat: DataFormatTopicKey.JSON_VALUE_TAB,
    metricsToBeTracked: 'temperature,humidity',
    publicMetrics: 'temperature',
    ownerUid: 'user_7890',
    id: 'device_4567',
  },
];

export const gatewayList: GatewayType[] = [
  {
    name: 'Main Building Gateway',
    key: 'gw-123456',
    ownerUid: 'user_7890',
    location: 'Main Server Room - Floor 1',
    isOnline: true,
  },
];
