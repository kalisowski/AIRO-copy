import { MapContext } from '@/app/providers/map/mapContext';
import { MapContextType } from '@/app/providers/map/mapContextType';
import { SidePanelContext } from '@/app/providers/sidePanel/sidePanelContext';
import { SidePanelContextType } from '@/app/providers/sidePanel/SidePanelContextType';
import { render } from '@testing-library/react';
import { ReactNode } from 'react';
import { vi } from 'vitest';
import Navbar from './Navbar';

vi.mock('@/features/authentication/hooks/useUser', () => ({
  useUser: () => ({
    user: { displayName: 'Test User' },
  }),
}));

const createSidePanelProviderWrapper = () => {
  const mockSidePanel: SidePanelContextType = {
    isSidePanelOpen: false,
    selectedDevice: null,
    map: null,
    toggleSidePanel: vi.fn(),
    openSidePanel: vi.fn(),
    closeSidePanel: vi.fn(),
    clearSelectedDevice: vi.fn(),
    displayDeviceDetails: vi.fn(),
    selectMap: vi.fn(),
  };

  return ({ children }: { children: ReactNode }) => (
    <SidePanelContext value={mockSidePanel}>{children}</SidePanelContext>
  );
};

const createMapProviderWrapper = () => {
  const mockMapContext: MapContextType = {
    map: null,
    setMap: vi.fn(),
  };

  return ({ children }: { children: ReactNode }) => (
    <MapContext value={mockMapContext}>{children}</MapContext>
  );
};

describe('Navbar Component', () => {
  it('should render the Navbar component', () => {
    const SidePanelProviderWrapper = createSidePanelProviderWrapper();
    const MapProviderWrapper = createMapProviderWrapper();

    render(
      <SidePanelProviderWrapper>
        <MapProviderWrapper>
          <Navbar />
        </MapProviderWrapper>
      </SidePanelProviderWrapper>,
    );

    const navbar = document.getElementById('navbar');
    expect(navbar).toBeInTheDocument();
  });
});
