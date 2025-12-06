import { Button } from '@/shared/components/ui/button/button.tsx';
import { DialogClose } from '@radix-ui/react-dialog';
import { FormActionsProps } from '@/types/FormActionsProps';

export function FormActions({ canSubmit, isSubmitting, submitLabel }: FormActionsProps) {
  return (
    <div className="flex w-full flex-col items-center justify-end gap-y-3 pt-10 lg:flex-row lg:gap-x-6 lg:gap-y-0">
      <DialogClose asChild>
        <Button className="w-full lg:w-1/4" type="submit" disabled={!canSubmit || isSubmitting}>
          {isSubmitting ? '…' : submitLabel}
        </Button>
      </DialogClose>
      <DialogClose asChild>
        <Button className="w-full lg:w-1/4" variant="ghost" type="button">
          Close
        </Button>
      </DialogClose>
    </div>
  );
}
