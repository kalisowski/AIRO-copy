import { cn } from '@/lib/utils';
import { Button } from '@/shared/components/ui/button/button';
import { useLocationFinder } from '@/shared/hooks/useLocationFinder';
import { Loader2, LocateFixed } from 'lucide-react';
import { useMap } from 'react-leaflet';

interface MapLocateButtonProps {
  className?: string;
  variant?: 'default' | 'ghost' | 'tabs' | 'dark';
  color?: 'primary-dark' | 'grey';
}

function MapLocateButton({
  className,
  color = 'primary-dark',
  variant = 'default',
}: MapLocateButtonProps) {
  const map = useMap();
  const { isLocating, isLocationActive, handleLocate } = useLocationFinder(map);

  return (
    <Button
      variant={variant}
      className={cn(`h-10 w-10`, className)}
      onClick={handleLocate}
      disabled={isLocating}
    >
      {isLocating ? (
        <Loader2 size={20} className={cn(`text-${color} animate-spin`)} />
      ) : (
        <LocateFixed
          size={20}
          className={isLocationActive ? cn(`text-${color} animate-pulse`) : 'text-white'}
        />
      )}
    </Button>
  );
}

export default MapLocateButton;
