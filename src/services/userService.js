// User service — stores user profiles in Firestore so they are visible
// in the Database (Firebase Auth users do not appear there by default).
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../config/firebase';

// Create / overwrite a user document keyed by the auth UID.
// Called right after signup so the user shows up in the `users` collection.
export const saveUserToDb = async (uid, { name, email }) => {
  try {
    await setDoc(doc(db, 'users', uid), {
      uid,
      name: name || '',
      email: email || '',
      createdAt: serverTimestamp(),
    });
  } catch (e) {
    // Non-fatal: auth already succeeded, so we just log this.
    console.warn('Could not save user to Firestore', e);
  }
};

// Update the last-login timestamp (creates the doc if missing).
export const touchUserLogin = async (uid, { name, email }) => {
  try {
    await setDoc(
      doc(db, 'users', uid),
      {
        uid,
        name: name || '',
        email: email || '',
        lastLoginAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (e) {
    console.warn('Could not update user login time', e);
  }
};

// Read a single user profile from Firestore.
export const getUserFromDb = async (uid) => {
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    return snap.exists() ? snap.data() : null;
  } catch (e) {
    console.warn('Could not read user from Firestore', e);
    return null;
  }
};
