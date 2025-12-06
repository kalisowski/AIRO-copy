export interface GatewayValues {
  gatewayName: string;
  gatewayKey: string;
}

export interface DeviceValues {
  deviceName: string;
  deviceDescription: string;
  deviceGateway: string;
  deviceLocation: string;
  metricsToTrack: string;
  metricsPublic: string;
  latitude: number;
  longitude: number;
}
