import { DeviceType } from '@/features/devices/types/DeviceType';

interface DeviceEditProps {
  device: DeviceType;
  handleCloseClick: () => void;
}
// TODO: Add form to edit device in database
export default function DeviceEdit({ device, handleCloseClick }: DeviceEditProps) {
  return (
    <div>
      <p>DeviceEdit component {device.name}</p>
      <p onClick={handleCloseClick}>close</p>
    </div>
  );
}
