import { createContext, use } from 'react';
import { MapContextType } from './mapContextType';

export const MapContext = createContext<MapContextType | null>(null);

export function useMapContext() {
  const context = use(MapContext);
  if (!context) {
    throw new Error('useMapContext must be used within a MapProvider');
  }
  return context;
}
