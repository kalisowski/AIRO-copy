import { getDevices, subscribeToDevices } from '@/features/devices/api/firestore';
import { DeviceType } from '@/features/devices/types/DeviceType';
import CustomControls from '@/features/map/CustomControls/CustomControls';
import CustomMarker from '@/features/map/CustomMarker/CustomMarker';
import { useFirestoreQuery } from '@/shared/hooks/useFirestoreQuery';
import { useSidePanel } from '@/shared/hooks/useSidePanel';
import MobileSearchBar from '@/widgets/Mobile/MobileSearchBar/MobileSearchBar';
import { MapContainer, TileLayer } from 'react-leaflet';
import MapClickHandler from '../MapClickHandler/MapClickHandler';
import MapInitializer from '../MapInitializer/MapInitializer';
import MapLocationInitializer from '../MapLocationInitializer/MapLocationInitializer';
import MapRefresher from '../MapRefresher/MapRefresher';

function CustomMapContainer() {
  const { isSidePanelOpen, displayDeviceDetails, clearSelectedDevice } = useSidePanel();

  function handleMarkerClick(device: DeviceType | undefined) {
    if (device === undefined) return;

    displayDeviceDetails(device);
  }

  const { data: devices = [] } = useFirestoreQuery<DeviceType[]>(
    ['devices'],
    getDevices,
    subscribeToDevices,
  );

  return (
    <div id="map" className="relative h-full w-full flex-1">
      <MapContainer
        className="absolute h-full w-full"
        center={[54.352, 18.646]}
        zoom={13}
        scrollWheelZoom={true}
        zoomControl={false}
        attributionControl={false}
      >
        <MapInitializer />

        <MapLocationInitializer />

        <MapClickHandler onMapClick={clearSelectedDevice} />

        <MapRefresher dependency={isSidePanelOpen} />

        <CustomControls className="hidden sm:flex" />

        <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />

        <MobileSearchBar />

        {devices.map((device) => (
          <CustomMarker
            key={device.id}
            device={device}
            onClick={() => {
              handleMarkerClick(device);
            }}
          />
        ))}
      </MapContainer>
    </div>
  );
}

export default CustomMapContainer;
