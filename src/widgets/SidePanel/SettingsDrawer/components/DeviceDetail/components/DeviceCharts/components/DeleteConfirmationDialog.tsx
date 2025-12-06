import DeleteIcon from '@/assets/delete-icon.svg?react';
import { SidePanelData } from '@/data/SidePanelData';
import { deleteDevice } from '@/features/devices/api/firestore';
import { DeviceType } from '@/features/devices/types/DeviceType';
import { Button } from '@/shared/components/ui/button/button';
import DialogPopup from '@/shared/components/ui/DialogPopup';
import SectionHeading from '@/shared/components/ui/SectionHeading';
import { useState } from 'react';

interface DeleteConfirmationDialogProps {
  device: DeviceType;
  handleAcceptClick: (device: DeviceType) => void;
}

function DeleteConfirmationDialog({ device, handleAcceptClick }: DeleteConfirmationDialogProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCloseClick = () => {
    setIsDialogOpen(false);
  };

  function removeDevice() {
    const removeDeviceAsync = async () => {
      try {
        await deleteDevice(device.id);
      } catch (error) {
        return error;
      }
    };

    removeDeviceAsync()
      .then(() => {
        handleCloseClick();
      })
      .catch((err: unknown) => {
        console.error(err);
      });
  }

  return (
    <DialogPopup
      size="auto"
      open={isDialogOpen}
      onOpenChange={setIsDialogOpen}
      trigger={
        <Button variant="dark" className="w-full gap-1 text-lg">
          <DeleteIcon className="!h-7 !w-auto" />
          {SidePanelData.removeDeviceButtonText}
        </Button>
      }
      title={<SectionHeading heading="Are you sure?" />}
      children={
        <div className="flex w-full gap-12">
          <Button
            className="w-24"
            onClick={() => {
              removeDevice();
              handleAcceptClick(device);
            }}
          >
            Yes
          </Button>
          <Button className="w-24" onClick={handleCloseClick}>
            Cancel
          </Button>
        </div>
      }
    />
  );
}

export default DeleteConfirmationDialog;
