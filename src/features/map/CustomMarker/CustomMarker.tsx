import { useAirQuality } from '@/features/devices/api/weatherbit';
import AirConditionerCard from '@/features/devices/components/AirConditionerChart/AirConditionerCard';
import { DeviceType } from '@/features/devices/types/DeviceType';
import { useSidePanel } from '@/shared/hooks/useSidePanel';
import L from 'leaflet';
import { useEffect, useState } from 'react';
import { renderToString } from 'react-dom/server';
import { Marker, Popup, useMap } from 'react-leaflet';
import RatingMarkerIcon from './components/RatingMarkerIcon';

interface CustomMarkerProps {
  device: DeviceType;
  onClick?: () => void;
}

function CustomMarker({ device, onClick }: CustomMarkerProps) {
  const { selectMap } = useSidePanel();
  const [icon, setIcon] = useState<L.DivIcon | null>(null);
  const position = [device.location.latitude, device.location.longitude] as [number, number];
  const map = useMap();

  const { data: airQualityData } = useAirQuality(position);
  const pm25 = airQualityData?.data[0]?.pm25 ?? 0;

  useEffect(() => {
    selectMap(map);
  }, [map, selectMap]);

  useEffect(() => {
    const iconHtml = renderToString(<RatingMarkerIcon rating={pm25} />);

    const customIcon = L.divIcon({
      html: iconHtml,
      className: 'custom-marker',
      iconSize: [36, 52],
      iconAnchor: [18, 52],
      popupAnchor: [0, -52],
    });

    setIcon(customIcon);
  }, [pm25]);

  const handleMarkerClick = () => {
    map.flyTo(position, map.getZoom(), { animate: true, duration: 0.5 });

    if (onClick) onClick();
  };

  const handleMarkerMouseOver = (e: L.LeafletMouseEvent) => {
    const marker = e.target as L.Marker;

    const timer = setTimeout(() => {
      marker.openPopup();
    }, 2000);

    marker.on('mouseout', () => {
      clearTimeout(timer);
    });
  };

  if (!icon) return null;

  return (
    <Marker
      position={position}
      icon={icon}
      eventHandlers={{
        click: handleMarkerClick,
        mouseover: handleMarkerMouseOver,
      }}
      riseOnHover={true}
      riseOffset={20}
    >
      <Popup maxWidth={328} autoClose={true} autoPan={true} closeButton={false}>
        <div className="flex h-full w-full items-center justify-center text-white">
          <AirConditionerCard device={device} />
        </div>
      </Popup>
    </Marker>
  );
}

export default CustomMarker;
