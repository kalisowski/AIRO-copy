import { use } from 'react';
import { SidePanelContext } from '@/app/providers/sidePanel/sidePanelContext';

export const useSidePanel = () => {
  const context = use(SidePanelContext);
  if (!context) {
    throw new Error('useSidePanel must be used within a SidePanelProvider');
  }
  return context;
};
