import ArrowIcon from '@/assets/arrow-icon.svg?react';
import NotificationIcon from '@/assets/notification-bell.svg?react';
import { SidePanelData } from '@/data/SidePanelData';
import { useUser } from '@/features/authentication/hooks/useUser';
import SectionHeading from '@/shared/components/ui/SectionHeading';
import { useSidePanel } from '@/shared/hooks/useSidePanel';
import NavbarToggle from '@/widgets/Header/Navbar/components/NavBarToggle/NavbarToggle';
import DevicesList from './components/DevicesList';
import SignOutControls from './components/SignOutControls';
import UserData from './components/UserData';

function UserPanel() {
  const user = useUser();
  const { closeSidePanel } = useSidePanel();

  return (
    <div className="relative flex h-full w-full flex-col p-5">
      <section className="mb-10 flex items-center justify-between sm:hidden">
        <div className="flex items-center gap-5">
          <ArrowIcon className="h-3 w-auto cursor-pointer sm:hidden" onClick={closeSidePanel} />
          <SectionHeading heading="Settings" />
        </div>
        <NotificationIcon className="h-5 w-auto cursor-pointer" />
      </section>
      <UserData />
      <DevicesList userId={user.user?.uid ?? ''} />
      <section className="absolute right-5 bottom-30 left-5 flex items-center justify-between sm:static sm:mt-20">
        <p className="text-grey">{SidePanelData.voroniClasterizationToggleText}</p>
        <NavbarToggle />
      </section>
      <SignOutControls />
    </div>
  );
}

export default UserPanel;
