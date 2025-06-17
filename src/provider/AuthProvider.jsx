import React, { createContext, useEffect, useState } from 'react';
import { auth } from '../firebase/firebase.config';
import { onAuthStateChanged, signOut } from 'firebase/auth';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currUser) => {
      setUser(currUser);
      setLoading(false);

      if (currUser) {
        // ✅ Get Firebase ID token and store it in localStorage
        const token = await currUser.getIdToken();
        localStorage.setItem('access-token', token);
      } else {
        // ❌ User is logged out — remove token
        localStorage.removeItem('access-token');
      }
    });

    return () => unsubscribe();
  }, []);

  const logOut = () => {
    localStorage.removeItem('access-token'); // Clear token on logout
    return signOut(auth);
  };

  const authInfo = {
    user,
    loading,
    logOut
  };

  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
