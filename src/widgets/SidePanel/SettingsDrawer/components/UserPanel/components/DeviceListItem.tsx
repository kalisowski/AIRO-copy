import { useMapContext } from '@/app/providers/map/mapContext';
import ArrowIcon from '@/assets/arrow-icon.svg?react';
import DeviceIcon from '@/assets/device-icon.svg?react';
import { DeviceType } from '@/features/devices/types/DeviceType';
import { useSidePanel } from '@/shared/hooks/useSidePanel';

interface DeviceListItemProps {
  device: DeviceType;
}

function DeviceListItem({ device }: DeviceListItemProps) {
  const { displayDeviceDetails } = useSidePanel();
  const { map } = useMapContext();
  return (
    <div
      className="bg-background-light relative flex cursor-pointer items-center gap-5 rounded-xs p-2"
      onClick={() => {
        displayDeviceDetails(device);
        if (map) {
          map.flyTo([device.location.latitude, device.location.longitude], 16);
        }
      }}
    >
      <div className="bg-primary flex h-15 min-w-15 items-center justify-end rounded-full">
        <DeviceIcon className="h-10 w-auto translate-x-2" />
      </div>
      <div>
        <p className="text-white">{device.name}</p>
        <p className="text-grey text-sm">{device.location.address}</p>
      </div>
      <ArrowIcon className="absolute right-5 h-4 w-auto rotate-z-270 sm:hidden" />
    </div>
  );
}

export default DeviceListItem;
