import { cn } from '@/lib/utils';
import { Button } from '@/shared/components/ui/button/button';
import { MinusIcon, PlusIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useMap } from 'react-leaflet';
import MapLocateButton from '../MapLocateButton/MapLocateButton';

interface CustomControlsProps {
  className?: string;
}

function CustomControls({ className }: CustomControlsProps) {
  const map = useMap();
  const [currentZoom, setCurrentZoom] = useState(map.getZoom());

  useEffect(() => {
    const handleZoomChange = () => {
      setCurrentZoom(map.getZoom());
    };

    map.on('zoom', handleZoomChange);
    return () => {
      map.off('zoom', handleZoomChange);
      map.off('locationfound');
      map.off('locationerror');
    };
  }, [map]);

  return (
    <div className={cn('absolute right-5 bottom-5 z-1000 flex flex-col gap-0.25', className)}>
      <Button
        className="h-10 w-10 rounded-b-none"
        onClick={() => map.zoomIn()}
        aria-label="Zoom in"
        disabled={currentZoom >= map.getMaxZoom()}
      >
        <PlusIcon size={20} />
      </Button>
      <Button
        className="h-10 w-10 rounded-t-none"
        onClick={() => map.zoomOut()}
        disabled={currentZoom <= map.getMinZoom()}
        aria-label="Zoom out"
      >
        <MinusIcon size={20} />
      </Button>
      <MapLocateButton className="mt-5" />
    </div>
  );
}

export default CustomControls;
