import AiroLogo from '@/assets/airo-logo.svg?react';
import CaretDownIcon from '@/assets/caret-down.svg?react';
import NotificationIcon from '@/assets/notification-bell.svg?react';
import { useUser } from '@/features/authentication/hooks/useUser';
import NavBarSearchInput from '@/shared/components/ui/input/NavbarSearchInput';
import { useSidePanel } from '@/shared/hooks/useSidePanel';
import NavbarToggle from './components/NavBarToggle/NavbarToggle';

function Navbar() {
  const { user } = useUser();
  const { toggleSidePanel } = useSidePanel();
  return (
    <div
      id="navbar"
      className="shadow-navbar bg-background-dark hidden h-15 w-full items-center lg:flex"
    >
      <div className="ml-8 flex flex-1 items-center justify-start gap-1.5">
        <AiroLogo className="h-8 w-auto" />
      </div>

      <div className="flex flex-shrink-0 items-center gap-4">
        <NavbarToggle />
        <NavBarSearchInput className="ml-4" placeholder="Type address..." />
      </div>

      <div className="mr-4.5 flex flex-1 items-center justify-end gap-5">
        <NotificationIcon />
        <div className="flex items-center gap-2" onClick={toggleSidePanel}>
          {/* TODO: Add actual user profile  */}
          {user?.photoURL ? (
            <img
              className="h-10 w-10 rounded-full bg-white"
              src={user.photoURL}
              alt="user profile"
            />
          ) : (
            <div className="h-10 w-10 rounded-full bg-white" />
          )}
          <p className="text-grey">{user?.displayName ?? 'username'}</p>
          <CaretDownIcon className="text-grey" />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
