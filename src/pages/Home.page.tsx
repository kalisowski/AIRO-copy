import ErrorIcon from '@/assets/error-icon.svg?react';
import SuccessIcon from '@/assets/success-icon.svg?react';
import CustomMapContainer from '@/features/map/CustomMapContainer/CustomMapContainer';
import { useSidePanel } from '@/shared/hooks/useSidePanel';
import SettingsDrawer from '@/widgets/SidePanel/SettingsDrawer/SettingsDrawer';
import { Toaster } from 'sonner';

function HomePage() {
  const { isSidePanelOpen } = useSidePanel();
  return (
    <div id="home-page" className="bg-background-default flex h-full">
      <div id="map" className="relative h-full w-full flex-1 bg-black">
        <CustomMapContainer />
      </div>

      {isSidePanelOpen && <SettingsDrawer />}

      <Toaster
        position="bottom-center"
        icons={{
          success: <SuccessIcon />,
          error: <ErrorIcon />,
        }}
        mobileOffset={0}
        toastOptions={{
          style: {
            width: 'auto',
            overflow: 'hidden',
            maxWidth: '100vw',
            whiteSpace: 'normal',
            wordWrap: 'break-word',
            textOverflow: 'ellipsis',
          },
        }}
      />
    </div>
  );
}

export default HomePage;
