import MapLocateButton from '@/features/map/MapLocateButton/MapLocateButton';
import NavBarSearchInput from '@/shared/components/ui/input/NavbarSearchInput';

function MobileSearchBar() {
  return (
    <div className="absolute top-8 z-999 flex h-8 w-screen items-center justify-center gap-4 px-4 sm:hidden">
      <NavBarSearchInput className="w-full rounded-sm bg-transparent" />
      <MapLocateButton className="h-8 w-8 border-none" color="grey" variant="ghost" />
    </div>
  );
}

export default MobileSearchBar;
