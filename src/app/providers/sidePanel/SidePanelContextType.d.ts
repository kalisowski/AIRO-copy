import { DeviceType } from '@/features/devices/types/DeviceType';
import { Map as LeafletMap } from 'leaflet';

export interface SidePanelContextType {
  isSidePanelOpen: boolean;
  selectedDevice: DeviceType | null;
  map: LeafletMap | null;
  toggleSidePanel: () => void;
  openSidePanel: () => void;
  closeSidePanel: () => void;
  clearSelectedDevice: () => void;
  displayDeviceDetails: (device: DeviceType) => void;
  selectMap: (map: LeafletMap) => void;
}
