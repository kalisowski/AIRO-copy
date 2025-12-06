/* eslint-disable @typescript-eslint/consistent-type-definitions */
// DeviceType cannot be an interface because firelordjs needs the keys to be of type string (interfaces don't enforce this)
// If the the keys are set explicitly in interface([key: string]: unknown), firelordjs will not be able to infer the type of the keys(because each key will be a string and not a literal type like: 'name','description','ownerUid', etc.)
// and will throw an error
import { DataFormatTopicKey } from '@/enum/TopicKeys.ts';

export type DeviceType = {
  name: string;
  description: string;
  location: {
    address: string;
    latitude: number;
    longitude: number;
  };
  gatewayId: string; // not used for now
  dataFormat: DataFormatTopicKey; // not used for now
  metricsToBeTracked: string; // not used for now
  publicMetrics: string; // not used for now
  ownerUid: string;
  id: string;
};
