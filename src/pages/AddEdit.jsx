import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { db, auth } from '../firebase';
import { addDoc, doc, getDoc, updateDoc, collection } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import Navbar from '../components/Navbar';

export default function AddEdit() {
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false); // ✅ Track auth check status
  const navigate = useNavigate();
  const { id } = useParams();

  // ✅ Wait for Firebase to finish auth state restoration
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (loggedInUser) => {
      if (loggedInUser) {
        setUser(loggedInUser);
      } else {
        navigate('/login'); // 🚀 redirect to login if not logged in
      }
      setAuthChecked(true);
    });
    return () => unsubscribe();
  }, [navigate]);

  // ✅ Load contact if editing
  useEffect(() => {
    if (id) {
      const loadData = async () => {
        try {
          const docRef = doc(db, 'contacts', id);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setForm(docSnap.data());
          }
        } catch (error) {
          console.error('Error fetching contact:', error);
        }
      };
      loadData();
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      alert('Login required to perform this action');
      return;
    }

    try {
      if (id) {
        // 📝 Update contact
        await updateDoc(doc(db, 'contacts', id), {
          name: form.name,
          email: form.email,
          phone: form.phone,
        });
      } else {
        // ➕ Create new contact
        await addDoc(collection(db, 'contacts'), {
          ...form,
          userId: user.uid,
        });
      }
      navigate('/');
    } catch (error) {
      console.error('❌ Firestore error:', error);
      alert('Permission error or Firestore misconfiguration');
    }
  };

  // 🔄 Show loading spinner while checking auth
  if (!authChecked) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-3">Checking authentication...</p>
      </div>
    );
  }

  return (
    <div className="container mt-5">
        <Navbar />
      <h4>{id ? 'Edit' : 'Add'} Contact</h4>
      {user && <p className="text-muted">Logged in as: <strong>{user.email}</strong></p>}
      <form onSubmit={handleSubmit} className="card p-3">
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="form-control mb-2"
          onChange={handleChange}
          value={form.name}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="form-control mb-2"
          onChange={handleChange}
          value={form.email}
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          className="form-control mb-2"
          onChange={handleChange}
          value={form.phone}
          required
        />
        <button className="btn btn-success">{id ? 'Update' : 'Add'}</button>
      </form>
    </div>
  );
}
