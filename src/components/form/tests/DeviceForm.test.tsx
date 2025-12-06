import { MapContext } from '@/app/providers/map/mapContext';
import { MapContextType } from '@/app/providers/map/mapContextType';
import { DeviceForm } from '@/components/form/DeviceForm.tsx';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@radix-ui/react-dialog';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';

function TestDeviceForm() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button">Open Form</button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle className="sr-only">Add a new device</DialogTitle>
        <DeviceForm />
        <DialogDescription className="hidden">Description</DialogDescription>
      </DialogContent>
    </Dialog>
  );
}

describe('DeviceForm inside a Dialog', () => {
  const createMapProviderWrapper = () => {
    const mockMapContext: MapContextType = {
      map: null,
      setMap: vi.fn(),
    };

    return ({ children }: { children: ReactNode }) => (
      <MapContext value={mockMapContext}>{children}</MapContext>
    );
  };

  const MapProviderWrapper = createMapProviderWrapper();

  it('renders the Add device and Close buttons', () => {
    render(
      <MapProviderWrapper>
        <TestDeviceForm />
      </MapProviderWrapper>,
    );
    fireEvent.click(screen.getByRole('button', { name: /Open Form/i }));

    expect(screen.getByRole('button', { name: /Add device/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Close/i })).toBeInTheDocument();
  });

  it('validates required fields before enabling submit', async () => {
    render(
      <MapProviderWrapper>
        <TestDeviceForm />
      </MapProviderWrapper>,
    );
    fireEvent.click(screen.getByRole('button', { name: /Open Form/i }));

    const submit = screen.getByRole('button', { name: /Add device/i });
    expect(submit).toBeDisabled();

    // fill Device’s name
    const nameInput = screen.getByLabelText(/Device’s name/i);
    fireEvent.change(nameInput, { target: { value: 'Foo' } });
    fireEvent.blur(nameInput);
    expect(submit).toBeDisabled();

    // fill Description
    const descInput = screen.getByLabelText(/Description/i);
    fireEvent.change(descInput, { target: { value: 'Bar' } });
    fireEvent.blur(descInput);
    expect(submit).toBeDisabled();

    // fill Location
    const locInput = screen.getByLabelText(/Location/i);
    fireEvent.change(locInput, { target: { value: 'Here' } });
    fireEvent.blur(locInput);

    await waitFor(() => {
      expect(submit).toBeEnabled();
    });
  });
});
