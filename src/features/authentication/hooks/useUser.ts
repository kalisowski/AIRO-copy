import { AuthContext } from '../context/authContext';
import { use } from 'react';

export function useUser() {
  const data = use(AuthContext);
  return data;
}
