import { initializeApp } from 'firebase/app'
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth'
import type { AuthUser } from '@/types/user'
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)


function mapUser(user: User): AuthUser {
  return {
    uid: user.uid,
    nome: user.displayName ?? user.email ?? 'Vendedor',
    email: user.email ?? '',
    fotoUrl: user.photoURL ?? undefined,
  }
}

const ALLOWED_EMAILS = ['caiog0822@gmail.com']

export async function loginWithGoogle(): Promise<AuthUser> {
  const provider = new GoogleAuthProvider()
  const result = await signInWithPopup(auth, provider)
  const user = mapUser(result.user)

  // const isAllowed = ALLOWED_EMAILS.includes(user.email)
  // // ou: const isAllowed = user.email.endsWith(`@${ALLOWED_DOMAIN}`)

  // if (!isAllowed) {
  //   await firebaseSignOut(auth)
  //   throw new Error('EMAIL_NAO_AUTORIZADO')
  // }

  return user
}

export async function logout(): Promise<void> {
  await firebaseSignOut(auth)
}

/** Subscribes to auth state changes. Returns the unsubscribe function. */
export function watchAuthState(callback: (user: AuthUser | null) => void): () => void {
  return onAuthStateChanged(auth, (user) => {
    callback(user ? mapUser(user) : null)
  })
}
