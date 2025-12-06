import AddNewItemTabs from '@/components/form/AddNewItemTabs.tsx';
import { SidePanelData } from '@/data/SidePanelData';
import { getUserDevices, subscribeToUserDevices } from '@/features/devices/api/firestore';
import { DeviceType } from '@/features/devices/types/DeviceType';
import { Button } from '@/shared/components/ui/button/button';
import DialogPopup from '@/shared/components/ui/DialogPopup.tsx';
import SectionHeading from '@/shared/components/ui/SectionHeading.tsx';
import { useFirestoreQuery } from '@/shared/hooks/useFirestoreQuery';
import DeviceListItem from './DeviceListItem';

interface DevicesListProps {
  userId: string;
}

function DevicesList({ userId }: DevicesListProps) {
  const { data: userDevices = [] } = useFirestoreQuery<DeviceType[]>(
    ['userDevices', userId],
    () => getUserDevices(userId),
    (callback) => subscribeToUserDevices(userId, callback),
  );

  return (
    <section className="flex h-100 flex-col gap-2 overflow-y-scroll">
      {userDevices.map((device) => (
        <DeviceListItem device={device} key={device.id} />
      ))}
      {userDevices.length === 0 && (
        <p className="text-grey mb-5 text-center">{SidePanelData.devicesEmptyListText}</p>
      )}
      <DialogPopup
        size="large"
        trigger={
          <Button variant="dark" className="w-full gap-1">
            + Add new
          </Button>
        }
        title={<SectionHeading heading="Add new" />}
        children={<AddNewItemTabs />}
      />
    </section>
  );
}

export default DevicesList;
