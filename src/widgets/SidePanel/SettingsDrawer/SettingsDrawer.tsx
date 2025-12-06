import { useUser } from '@/features/authentication/hooks/useUser';
import { useSidePanel } from '@/shared/hooks/useSidePanel';
import DeviceDetail from './components/DeviceDetail/DeviceDetail';
import SignIn from './components/SignIn/SignIn';
import UserPanel from './components/UserPanel/UserPanel';

function SettingsDrawer() {
  const { user } = useUser();
  const { selectedDevice } = useSidePanel();

  if (!user) {
    return (
      <div className="bg-background-default z-1000 h-full w-full sm:w-90">
        <SignIn />
      </div>
    );
  }
  return (
    <div className="bg-background-default z-1000 h-full w-full sm:w-90">
      {!selectedDevice && <UserPanel />}
      {selectedDevice && <DeviceDetail device={selectedDevice} />}
    </div>
  );
}

export default SettingsDrawer;
