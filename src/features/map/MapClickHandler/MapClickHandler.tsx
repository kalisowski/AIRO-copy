import { useMapEvent } from 'react-leaflet';

export default function MapClickHandler({ onMapClick }: { onMapClick: () => void }) {
  useMapEvent('click', () => {
    onMapClick();
  });
  return null;
}
