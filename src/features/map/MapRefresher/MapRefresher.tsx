import { useEffect } from 'react';
import { useMap } from 'react-leaflet';

export default function MapRefresher({ dependency }: { dependency: boolean }) {
  const map = useMap();

  useEffect(() => {
    map.invalidateSize();
  }, [dependency, map]);

  return null;
}
