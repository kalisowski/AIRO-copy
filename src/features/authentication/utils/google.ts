import { auth, googleProvider } from '@/app/firebase/firebase.config';
import { signInWithPopup } from 'firebase/auth';

export function signInWithGoogle() {
  signInWithPopup(auth, googleProvider).catch((error: unknown) => {
    console.log('error', error);
    // TODO: display a error toast
  });
}
