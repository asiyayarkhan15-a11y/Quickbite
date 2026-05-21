// Auth context — wraps Firebase Auth and exposes the current user
// plus signup / login / logout helpers to the whole app.
import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../config/firebase';
import { saveUserToDb, touchUserLogin } from '../services/userService';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  // Listen for login/logout events; keeps the user in sync after restarts.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setInitializing(false);
    });
    return unsubscribe;
  }, []);

  // Register a new user, store their display name in Auth, and save a
  // profile document to the Firestore `users` collection.
  const signup = async (name, email, password) => {
    const cred = await createUserWithEmailAndPassword(
      auth,
      email.trim(),
      password
    );
    await updateProfile(cred.user, { displayName: name.trim() });
    await saveUserToDb(cred.user.uid, {
      name: name.trim(),
      email: email.trim(),
    });
    setUser({ ...cred.user });
    return cred.user;
  };

  // Log in an existing user and refresh their Firestore login timestamp.
  const login = async (email, password) => {
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    await touchUserLogin(cred.user.uid, {
      name: cred.user.displayName || '',
      email: cred.user.email || '',
    });
    return cred.user;
  };

  // Log the current user out.
  const logout = () => signOut(auth);

  const value = { user, initializing, signup, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
