import { DeviceType } from '@/features/devices/types/DeviceType';
import { Map as LeafletMap } from 'leaflet';
import { useCallback, useMemo, useState } from 'react';
import { SidePanelContextType } from './SidePanelContextType';
import { SidePanelContext } from './sidePanelContext';

export const SidePanelProvider = ({ children }: { children: React.ReactNode }) => {
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState<DeviceType | null>(null);
  const [map, setMap] = useState<LeafletMap | null>(null);

  const toggleSidePanel = () => {
    setIsSidePanelOpen((prev) => !prev);
  };

  const openSidePanel = () => {
    setIsSidePanelOpen(true);
  };

  const closeSidePanel = () => {
    setIsSidePanelOpen(false);
  };

  const clearSelectedDevice = () => {
    setSelectedDevice(null);
  };

  const displayDeviceDetails = useCallback((device: DeviceType) => {
    setSelectedDevice((prev) => {
      if (prev?.id === device.id) {
        return null;
      } else {
        setIsSidePanelOpen(true);
        return device;
      }
    });
  }, []);

  const selectMap = (map: LeafletMap) => {
    setMap(map);
  };

  const value = useMemo<SidePanelContextType>(() => {
    return {
      isSidePanelOpen: isSidePanelOpen,
      selectedDevice: selectedDevice,
      toggleSidePanel,
      openSidePanel,
      closeSidePanel,
      displayDeviceDetails,
      clearSelectedDevice,
      selectMap,
      map,
    };
  }, [displayDeviceDetails, isSidePanelOpen, map, selectedDevice]);

  return <SidePanelContext {...{ value }}>{children}</SidePanelContext>;
};
