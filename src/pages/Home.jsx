import React, { useEffect, useState } from 'react';
import { db, auth } from '../firebase';
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Home() {
  const [contacts, setContacts] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // 👤 Watch user login
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        navigate('/login');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  // 📄 Fetch only current user's contacts
  useEffect(() => {
    if (!user) return;

    const fetchContacts = async () => {
      try {
        const q = query(collection(db, 'contacts'), where('userId', '==', user.uid));
        const querySnapshot = await getDocs(q);
        const contactsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setContacts(contactsData);
      } catch (error) {
        console.error('Error fetching contacts:', error);
      }
    };

    fetchContacts();
  }, [user]);

  // ❌ Delete contact
  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, 'contacts', id));
      setContacts(contacts.filter(contact => contact.id !== id));
    } catch (error) {
      console.error('Delete failed:', error);
    }
  };

  return (
    <div className="container mt-5">
        <Navbar />
      <h3>My Contacts</h3>
      <button className="btn btn-primary mb-3" onClick={() => navigate('/add')}>
        Add Contact
      </button>
      {contacts.length === 0 ? (
        <p>No contacts found</p>
      ) : (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Name</th><th>Email</th><th>Phone</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map(({ id, name, email, phone }) => (
              <tr key={id}>
                <td>{name}</td>
                <td>{email}</td>
                <td>{phone}</td>
                <td>
                  <button className="btn btn-warning me-2" onClick={() => navigate(`/update/${id}`)}>Edit</button>
                  <button className="btn btn-danger" onClick={() => handleDelete(id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
