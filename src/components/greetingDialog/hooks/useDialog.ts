import { use } from 'react';
import { DialogContext } from '@/components/greetingDialog/context/greetingDialogContext.tsx';

export function useDialog() {
  const context = use(DialogContext);
  if (!context) throw new Error('useDialog must be used within <DialogProvider>');
  return context;
}
