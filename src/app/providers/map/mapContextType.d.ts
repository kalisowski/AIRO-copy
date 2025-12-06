import { Map } from 'leaflet';

interface MapContextType {
  map: Map | null;
  setMap: (map: Map) => void;
}
