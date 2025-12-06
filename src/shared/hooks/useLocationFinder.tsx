import { ErrorEvent, LocationEvent, Map } from 'leaflet';
import { useState } from 'react';
import { toast } from 'sonner';
import { ToastText } from '../components/ui/ToastText';

/**
 * A custom hook for handling location finding in Leaflet maps
 * @param map - The Leaflet map instance
 * @returns Object containing location state and handler functions
 */
export const useLocationFinder = (map: Map | null) => {
  const [isLocating, setIsLocating] = useState(false);
  const [isLocationActive, setIsLocationActive] = useState(false);

  const handleLocate = () => {
    if (!map) return;

    if (isLocationActive) {
      setIsLocationActive(false);
      return;
    }

    setIsLocating(true);

    map.locate({
      watch: true,
      setView: false,
      maxZoom: 16,
      timeout: 10000,
    });

    const locationFoundHandler = (e: LocationEvent) => {
      const locationDistance = map.getCenter().distanceTo(e.latlng);

      if (locationDistance > 100) {
        map.flyTo(e.latlng, 16, {
          duration: 1.5,
          easeLinearity: 0.25,
        });
      }

      setIsLocating(false);
      setIsLocationActive(true);

      map.off('locationfound', locationFoundHandler);
    };

    const locationErrorHandler = (e: ErrorEvent) => {
      console.error('Location error:', e.message);
      setIsLocating(false);
      setIsLocationActive(false);
      map.off('locationerror', locationErrorHandler);

      toast.error(
        <ToastText reaction="Oops!" text="Unable to locate. Please check your device settings." />,
        {
          unstyled: true,
          classNames: {
            toast:
              'flex items-center rounded-xs whitespace-nowrap bg-secondary p-4 text-white-bright',
          },
        },
      );
    };

    map.on('locationfound', locationFoundHandler);
    map.on('locationerror', locationErrorHandler);

    return () => {
      map.off('locationfound', locationFoundHandler);
      map.off('locationerror', locationErrorHandler);
    };
  };

  const resetLocation = () => {
    setIsLocationActive(false);
    setIsLocating(false);
  };

  return {
    isLocating,
    isLocationActive,
    handleLocate,
    resetLocation,
  };
};
