import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@radix-ui/react-dialog';
import { FormActions } from '@/shared/components/ui/form/FormActions';
import { FormActionsProps } from '@/types/FormActionsProps';

describe('FormActions', () => {
  function TestFormActions(props: FormActionsProps) {
    return (
      <Dialog open>
        <DialogTrigger asChild>
          <button type="button">Open</button>
        </DialogTrigger>
        <DialogTitle className="sr-only">Add a new device</DialogTitle>
        <DialogContent>
          <FormActions {...props} />
          <DialogDescription className="hidden">Description</DialogDescription>
        </DialogContent>
      </Dialog>
    );
  }

  it('renders both buttons and disables submit when canSubmit=false', () => {
    render(<TestFormActions canSubmit={false} isSubmitting={false} submitLabel="Add device" />);
    expect(screen.getByRole('button', { name: /Add device/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /Close/i })).toBeInTheDocument();
  });

  it('enables the submit button when canSubmit=true', () => {
    render(<TestFormActions canSubmit={true} isSubmitting={false} submitLabel="Add device" />);
    const btn = screen.getByRole('button', { name: /Add device/i });
    expect(btn).toBeEnabled();
    fireEvent.click(btn);
  });
});
