import { ReactNode, useEffect, useMemo, useState } from 'react';
import { useUser } from '@/features/authentication/hooks/useUser.ts';
import DialogPopup from '@/shared/components/ui/DialogPopup.tsx';
import { DialogContext } from '@/components/greetingDialog/context/greetingDialogContext.tsx';
import { GreetingDialog } from '@/components/greetingDialog/GreetingDialog.tsx';

export function DialogProvider({ children }: { children: ReactNode }) {
  const { isLoading, isAuthenticated } = useUser();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      setIsOpen(true);
    }
  }, [isLoading, isAuthenticated]);

  const contextValue = useMemo(() => ({ isOpen, setIsOpen }), [isOpen]);

  return (
    <DialogContext value={contextValue}>
      <DialogPopup
        open={isOpen}
        onOpenChange={setIsOpen}
        title={<span className="sr-only">Greeting message</span>}
      >
        <GreetingDialog />
      </DialogPopup>

      {children}
    </DialogContext>
  );
}
