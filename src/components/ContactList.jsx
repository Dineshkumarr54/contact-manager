import React, { useEffect, useState } from 'react';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';

export default function ContactList() {
  const [contacts, setContacts] = useState([]);

  const fetchContacts = async () => {
    const snapshot = await getDocs(collection(db, 'contacts'));
    setContacts(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const deleteContact = async (id) => {
    await deleteDoc(doc(db, 'contacts', id));
    fetchContacts(); // Refresh list
  };

  return (
    <div className="mt-4">
      <h4>Contact List</h4>
      <div className="row">
        {contacts.map((c) => (
          <div className="col-md-4 mb-3" key={c.id}>
            <div className="card p-3 shadow-sm">
              <h5>{c.name}</h5>
              <p>Email: {c.email}</p>
              <p>Phone: {c.phone}</p>
              <button className="btn btn-danger btn-sm" onClick={() => deleteContact(c.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
