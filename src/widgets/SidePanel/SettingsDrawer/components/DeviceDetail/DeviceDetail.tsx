import ArrowIcon from '@/assets/arrow-icon.svg?react';
import EditIcon from '@/assets/edit-icon.svg?react';
import LocationIcon from '@/assets/location-icon.svg?react';
import CloseIcon from '@/assets/plus-icon.svg?react';
import { DeviceType } from '@/features/devices/types/DeviceType';
import SectionHeading from '@/shared/components/ui/SectionHeading';
import { useMemo, useState } from 'react';
import DeviceCharts from './components/DeviceCharts/DeviceCharts';
import DeviceEdit from './components/DeviceEdit';

import { useSidePanel } from '@/shared/hooks/useSidePanel';

export default function DeviceDetail({ device }: { device: DeviceType }) {
  const { clearSelectedDevice, map } = useSidePanel();
  const [isEditWindowOpen, setIsEditWindowOpen] = useState<boolean>(false);

  const handleEditClick = () => {
    setIsEditWindowOpen((prev) => !prev);
  };

  const handleCloseClick = () => {
    clearSelectedDevice();
    map?.closePopup();
  };

  const renderedContent = useMemo(() => {
    if (isEditWindowOpen) {
      return <DeviceEdit device={device} handleCloseClick={handleEditClick} />;
    } else {
      return <DeviceCharts device={device} handleCloseClick={clearSelectedDevice} />;
    }
  }, [isEditWindowOpen, device, clearSelectedDevice]);

  return (
    <div className="p-5 pt-8 text-white">
      <div className="mb-5 flex flex-col justify-between gap-2">
        <div className="flex items-center justify-between gap-5">
          <div className="flex items-center gap-5">
            <ArrowIcon
              className="block h-3 w-auto cursor-pointer sm:hidden"
              onClick={handleCloseClick}
            />
            <SectionHeading heading={device.name} />
            <EditIcon className="block h-4 w-auto cursor-pointer" onClick={handleEditClick} />
          </div>
          <CloseIcon
            className="hidden h-7 w-auto cursor-pointer sm:block"
            onClick={handleCloseClick}
          />
        </div>
        <div className="flex items-center gap-2 pl-5 text-sm sm:pl-0">
          <LocationIcon className="h-6 w-6 min-w-6 cursor-pointer" />
          <p>{device.location.address}</p>
        </div>
        <div className="flex items-center gap-3.5 pl-7 text-sm sm:pl-2">
          <EditIcon className="block h-3 min-w-3 cursor-pointer" />
          <p>comment...</p>
        </div>
      </div>
      {renderedContent}
    </div>
  );
}
