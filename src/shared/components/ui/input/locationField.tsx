import { Input } from '@/shared/components/ui/input/shadcn-components/input.tsx';
import { Label } from '@/shared/components/ui/input/shadcn-components/label.tsx';
import { FieldProps } from '@/types/FieldProps';
import { ChangeEvent } from 'react';
import LocationIcon from '@/assets/location-icon.svg?react';
import { OpenStreetMapProvider } from 'leaflet-geosearch';

function LocationField({
  id,
  label,
  placeholder = '',
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  onLocate,
}: FieldProps) {
  const provider = new OpenStreetMapProvider();

  const handleLocationIconClick = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude: lat, longitude: lng } = position.coords;
        onLocate?.(lat, lng);
        provider
          .search({
            query: String(lat) + ', ' + String(lng),
          })
          .then((results) => {
            const address = results[0]?.label ?? `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
            onChange(address);
          })
          .catch((err: unknown) => {
            console.error('Reverse-geocode failed', err);
            onChange(`${lat.toFixed(5)}, ${lng.toFixed(5)}`);
          });
      },
      (err) => {
        console.error('Geolocation error:', err.message);
      },
      { enableHighAccuracy: true },
    );
  };
  return (
    <div className="w-full">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex items-center">
        <Input
          type={type}
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            onChange(e.target.value);
          }}
          onBlur={onBlur}
          aria-invalid={!!error}
        />
        <LocationIcon onClick={handleLocationIconClick} className="cursor-pointer" />
      </div>
      {error && <div className="text-danger mt-1 text-sm">{error}</div>}
    </div>
  );
}

export default LocationField;
