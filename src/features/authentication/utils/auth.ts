import { auth } from '@/app/firebase/firebase.config';
import { signOut as firebaseSignOut } from 'firebase/auth';

export function signOut() {
  firebaseSignOut(auth).catch((error: unknown) => {
    console.error('Sign out error:', error);
    // TODO: display an error toast message
  });
}
