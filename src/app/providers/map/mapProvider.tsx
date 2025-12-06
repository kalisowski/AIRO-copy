import { Map } from 'leaflet';
import { ReactNode, useMemo, useState } from 'react';
import { MapContext } from './mapContext';

export function MapProvider({ children }: { children: ReactNode }) {
  const [map, setMap] = useState<Map | null>(null);
  const value = useMemo(() => ({ map, setMap }), [map]);
  return <MapContext value={value}>{children}</MapContext>;
}
