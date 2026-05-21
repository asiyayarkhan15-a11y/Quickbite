// Firebase configuration for QuickBite Food Delivery App
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyAO_TQJeVMuA75tSu-IIDTEk9Ln-Oiz7FQ',
  authDomain: 'quickbite-e03db.firebaseapp.com',
  projectId: 'quickbite-e03db',
  storageBucket: 'quickbite-e03db.firebasestorage.app',
  messagingSenderId: '710157297723',
  appId: '1:710157297723:web:71a15f47ee9660c384d41e',
  measurementId: 'G-CVTLN0Y8YM',
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize Auth with AsyncStorage persistence so the user stays
// logged in across app restarts (required for React Native).
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Initialize Cloud Firestore for storing orders
export const db = getFirestore(app);

export default app;
