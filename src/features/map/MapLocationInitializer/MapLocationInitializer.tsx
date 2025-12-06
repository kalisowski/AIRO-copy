import { ErrorEvent, LocationEvent } from 'leaflet';
import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import { toast } from 'sonner';

function MapLocationInitializer() {
  const map = useMap();

  useEffect(() => {
    map.locate({
      setView: true,
      maxZoom: 16,
      timeout: 10000,
      enableHighAccuracy: true,
    });

    const handleLocationFound = (e: LocationEvent) => {
      const currentCenter = map.getCenter();
      const locationDistance = currentCenter.distanceTo(e.latlng);

      if (locationDistance > 100) {
        map.flyTo(e.latlng, 16, {
          duration: 1.5,
          easeLinearity: 0.25,
        });
      }
    };

    const handleLocationError = (e: ErrorEvent) => {
      console.error('Location error:', e.message);
      toast.error("Couldn't find your location. Using default location instead.");
    };

    map.on('locationfound', handleLocationFound);
    map.on('locationerror', handleLocationError);

    return () => {
      map.off('locationfound', handleLocationFound);
      map.off('locationerror', handleLocationError);
    };
  }, [map]);

  return null;
}

export default MapLocationInitializer;
