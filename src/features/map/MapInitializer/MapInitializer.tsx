import { useMapContext } from '@/app/providers/map/mapContext';
import { useEffect } from 'react';
import { useMap } from 'react-leaflet';

function MapInitializer() {
  const map = useMap();
  const { setMap } = useMapContext();

  useEffect(() => {
    setMap(map);
  }, [map, setMap]);

  return null;
}

export default MapInitializer;
