import AddNewItemTabs from '@/components/form/AddNewItemTabs';
import DialogPopup from '@/shared/components/ui/DialogPopup';
import SectionHeading from '@/shared/components/ui/SectionHeading';
import { useSidePanel } from '@/shared/hooks/useSidePanel';
import { Map, Plus, Settings } from 'lucide-react';

function MobileNav() {
  const { toggleSidePanel } = useSidePanel();

  return (
    <div className="absolute bottom-0 left-0 z-999 mb-4 flex w-screen sm:hidden">
      <div className="bg-background-dark mx-4 flex h-12 w-full items-center justify-between rounded-md px-11.5 sm:hidden">
        <div>
          <Map size={24} className="text-white" />
        </div>
        <DialogPopup
          size="large"
          trigger={
            <div className="bg-grey-3 flex h-7 w-7 items-center justify-center rounded-[10px] hover:bg-white">
              <Plus size={24} className="text-background-dark" />
            </div>
          }
          title={<SectionHeading heading="Add new" />}
          children={<AddNewItemTabs />}
        />

        <div>
          <Settings size={24} className="text-grey-3 hover:text-white" onClick={toggleSidePanel} />
        </div>
      </div>
    </div>
  );
}

export default MobileNav;
