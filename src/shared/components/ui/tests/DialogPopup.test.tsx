import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import SectionHeading from '@/shared/components/ui/SectionHeading.tsx';
import DialogPopup from '@/shared/components/ui/DialogPopup.tsx';

function TestDialog() {
  return (
    <DialogPopup
      trigger={<button type="button">Open Me</button>}
      title={<SectionHeading heading="My Title" />}
    >
      <p>Dialog body</p>
    </DialogPopup>
  );
}

describe('DialogPopup', () => {
  it('renders trigger but not content initially', () => {
    render(<TestDialog />);

    // trigger is in the document
    expect(screen.getByRole('button', { name: /Open Me/i })).toBeInTheDocument();

    // content should not be visible before click
    expect(screen.queryByText(/My Title/i)).toBeNull();
    expect(screen.queryByText(/Dialog body/i)).toBeNull();
  });

  it('opens and closes when trigger is clicked', () => {
    render(<TestDialog />);

    // click the trigger
    fireEvent.click(screen.getByRole('button', { name: /Open Me/i }));

    // now the title and children should appear
    expect(screen.getByText(/My Title/i)).toBeInTheDocument();
    expect(screen.getByText(/Dialog body/i)).toBeInTheDocument();

    // find the close button
    const closeButton = screen.getByRole('button', { name: /close/i });
    expect(closeButton).toBeInTheDocument();

    // click close
    fireEvent.click(closeButton);

    // content should be hidden again
    expect(screen.queryByText(/My Title/i)).toBeNull();
    expect(screen.queryByText(/Dialog body/i)).toBeNull();
  });
});
