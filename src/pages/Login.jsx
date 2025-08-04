import React, { useEffect, useState } from 'react';
import { auth, provider } from '../firebase';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // 🔄 Monitor login status
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (loggedInUser) => {
      if (loggedInUser) {
        setUser(loggedInUser);
        navigate('/'); // 🚀 redirect to home if logged in
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  // 🔐 Google Login
  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
      navigate('/');
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login failed');
    }
  };

  // 🔓 Logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <div className="container mt-5 text-center">
      <h3>Login Page</h3>

      {user ? (
        <>
          <p className="text-success">Logged in as: <strong>{user.email}</strong></p>
          <button className="btn btn-danger mt-3" onClick={handleLogout}>
            Sign Out
          </button>
        </>
      ) : (
        <button className="btn btn-primary" onClick={handleLogin}>
          Sign in with Google
        </button>
      )}
    </div>
  );
}
