import { createContext } from 'react';
import { SidePanelContextType } from './SidePanelContextType';

export const SidePanelContext = createContext<SidePanelContextType | undefined>(undefined);
