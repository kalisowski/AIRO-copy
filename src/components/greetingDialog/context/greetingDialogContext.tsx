import { createContext } from 'react';
import { DialogContextType } from '@/components/greetingDialog/context/GreetingDialogContextType';

export const DialogContext = createContext<DialogContextType | undefined>(undefined);
