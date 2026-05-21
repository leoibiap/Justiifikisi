import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, signOut, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { getFirestore, getDocFromServer, doc, initializeFirestore, memoryLocalCache } from 'firebase/firestore';
// Configuration from JSON
import firebaseConfigJSON from '../../firebase-applet-config.json';
import useStore from './lib/store';

// Configuration from Environment Variables
const envConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
  firestoreDatabaseId: import.meta.env.VITE_FIREBASE_FIRESTORE_DATABASE_ID
};

// Merge configurations: Environment variables take precedence over JSON
const isProd = typeof window !== 'undefined' && !window.location.hostname.includes('localhost') && !window.location.hostname.includes('ais-dev');

const firebaseConfig = {
  ...firebaseConfigJSON,
  ...Object.fromEntries(Object.entries(envConfig).filter(([_, v]) => v != null))
};

// If in production and authDomain is missing, try to infer it
if (isProd && !firebaseConfig.authDomain && firebaseConfig.projectId) {
    firebaseConfig.authDomain = `${firebaseConfig.projectId}.firebaseapp.com`;
}

let app;
let auth;
let db;
let isOffline = false;

// Validation function for firebase config
const isConfigValid = (config) => {
  return config && config.apiKey && config.projectId && (config.firestoreDatabaseId || config.projectId);
};

if (isConfigValid(firebaseConfig)) {
    try {
        app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
        auth = getAuth(app);
        
        // Set persistence to Local explicitly to help with session stability
        setPersistence(auth, browserLocalPersistence).catch(err => console.error("Persistence error", err));

        // Use memoryLocalCache to avoid primary lease errors in dev/preview environments
        // Use experimentalForceLongPolling to fix connection issues in restricted environments
        db = initializeFirestore(app, {
            localCache: memoryLocalCache(),
            experimentalForceLongPolling: true,
            // @ts-ignore - useFetchStreams can help in environments where HTTP/2 streams are unstable
            useFetchStreams: false
        }, firebaseConfig.firestoreDatabaseId && firebaseConfig.firestoreDatabaseId !== "" ? firebaseConfig.firestoreDatabaseId : '(default)');

        // Define a function explicitly to catch promise
        const testConnection = async () => {
            try {
                await getDocFromServer(doc(db, 'test', 'connection'));
            } catch (error) {
                if(error instanceof Error && error.message.includes('the client is offline')) {
                    console.warn("Firestore client is offline. Falling back to local cache.");
                    isOffline = true;
                    useStore.setState(state => { state.isOffline = true; });
                }
            }
        };
        // test connection gracefully
        testConnection().catch(e => {
             console.warn("Firestore initial connection test failed", e);
             isOffline = true;
             useStore.setState(state => { state.isOffline = true; });
        });
    } catch (e) {
        console.error("Failed to initialize Firebase. Running in Standalone mode.", e);
        app = null;
        auth = null;
        db = null;
        isOffline = true;
    }
} else {
    console.warn("Firebase configuration is invalid or missing. Running in Standalone mode.");
    isOffline = true;
}

export { auth, db, isOffline };

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Enhanced Google Login with Popup (prioritizing popup for better reliability in sandboxed environments)
export const signInWithGoogle = async () => {
    if (!auth) throw new Error("Modo offline");
    try {
        // Try popup first as it is more robust in this environment
        return await signInWithPopup(auth, googleProvider);
    } catch (error: any) {
        console.error("Auth error with popup:", error);
        
        // If popup is blocked or fails, try redirect as fallback
        if (error.code === 'auth/popup-blocked' || error.code === 'auth/popup-closed-by-user') {
            console.log("Falling back to redirect due to popup issue");
            return await signInWithRedirect(auth, googleProvider);
        }
        
        throw error;
    }
};

// Call this on mount in some top-level component if using redirect
export const handleAuthRedirect = async () => {
    if (!auth) return null;
    try {
        return await getRedirectResult(auth);
    } catch (error) {
        console.error("Auth redirect error:", error);
        return null;
    }
};
export const loginWithEmail = (email, password) => auth ? signInWithEmailAndPassword(auth, email, password) : Promise.reject("Modo offline");
export const registerWithEmail = (email, password) => auth ? createUserWithEmailAndPassword(auth, email, password) : Promise.reject("Modo offline");
export const resetPassword = (email) => auth ? sendPasswordResetEmail(auth, email) : Promise.reject("Modo offline");
export const logout = () => auth ? signOut(auth) : Promise.resolve();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  } | null;
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  // If we are in standalone mode, just console warn and return gracefully to avoid breaking the app UI
  if (!db || isOffline) {
      console.warn("Local storage fallback trigger for: ", operationType, path, error);
      return; 
  }

  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : (typeof error === 'object' ? JSON.stringify(error) : String(error)),
    authInfo: auth?.currentUser ? {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    } : null,
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
