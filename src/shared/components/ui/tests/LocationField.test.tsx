import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeAll, beforeEach, afterEach } from 'vitest';
import { OpenStreetMapProvider } from 'leaflet-geosearch';
import LocationField from '@/shared/components/ui/input/locationField.tsx';

describe('LocationField', () => {
  const LAT = 12.34;
  const LNG = 56.78;
  const MOCK_LABEL = 'Gdansk, Poland';

  const onChange = vi.fn();
  const onLocate = vi.fn();
  const onBlur = vi.fn();

  let geoSpy: ReturnType<typeof vi.spyOn>;
  let searchSpy: ReturnType<typeof vi.spyOn>;

  beforeAll(() => {
    Object.defineProperty(global.navigator, 'geolocation', {
      value: { getCurrentPosition: vi.fn() },
      writable: true,
    });
  });

  beforeEach(() => {
    vi.clearAllMocks();

    // stub getCurrentPosition
    geoSpy = vi.spyOn(navigator.geolocation, 'getCurrentPosition').mockImplementation((success) => {
      success({
        coords: { latitude: LAT, longitude: LNG },
        timestamp: Date.now(),
      } as GeolocationPosition);
    });

    // stub reverse-geocode
    searchSpy = vi.spyOn(OpenStreetMapProvider.prototype as never, 'search').mockResolvedValue([
      {
        x: LNG,
        y: LAT,
        label: MOCK_LABEL,
        bounds: [
          [LAT, LNG],
          [LAT, LNG],
        ],
        raw: {
          place_id: 0,
          licence: '',
          osm_type: '',
          osm_id: 0,
          boundingbox: ['', ''],
          lat: String(LAT),
          lon: String(LNG),
          display_name: MOCK_LABEL,
          class: '',
          type: '',
          importance: 0,
        },
        latlng: [LAT, LNG] as [number, number],
      },
    ]);
  });

  afterEach(() => {
    geoSpy.mockRestore();
    searchSpy.mockRestore();
  });

  it('renders the input and label', () => {
    render(
      <LocationField
        id="loc"
        label="Location"
        value=""
        onChange={onChange}
        onBlur={onBlur}
        onLocate={onLocate}
      />,
    );
    expect(screen.getByLabelText('Location')).toBeInTheDocument();
  });

  it('calls onLocate and onChange when the icon is clicked', async () => {
    const { container } = render(
      <LocationField
        id="loc"
        label="Location"
        value=""
        onChange={onChange}
        onBlur={onBlur}
        onLocate={onLocate}
      />,
    );
    const svg = container.querySelector('svg');
    if (!svg) throw new Error('Could not find location icon');
    fireEvent.click(svg);

    await waitFor(() => {
      expect(onLocate).toHaveBeenCalledWith(LAT, LNG);
      expect(onChange).toHaveBeenCalledWith(MOCK_LABEL);
    });
  });

  it('falls back to coords if reverse-geocode errors', async () => {
    searchSpy.mockRejectedValueOnce(new Error('fail'));

    const { container } = render(
      <LocationField
        id="loc"
        label="Location"
        value=""
        onChange={onChange}
        onBlur={onBlur}
        onLocate={onLocate}
      />,
    );
    const svg = container.querySelector('svg');
    if (!svg) throw new Error('Could not find location icon');
    fireEvent.click(svg);

    const fallback = `${LAT.toFixed(5)}, ${LNG.toFixed(5)}`;
    await waitFor(() => {
      expect(onLocate).toHaveBeenCalledWith(LAT, LNG);
      expect(onChange).toHaveBeenCalledWith(fallback);
    });
  });
});
