import React, { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';

export default function ContactForm({ fetchContacts }) {
  const [contact, setContact] = useState({ name: '', email: '', phone: '' });

  const handleChange = (e) => {
    setContact({ ...contact, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, 'contacts'), contact);
    setContact({ name: '', email: '', phone: '' });
    fetchContacts();
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 shadow">
      <h4>Add Contact</h4>
      <input name="name" className="form-control mb-2" value={contact.name} onChange={handleChange} placeholder="Name" required />
      <input name="email" className="form-control mb-2" value={contact.email} onChange={handleChange} placeholder="Email" required />
      <input name="phone" className="form-control mb-2" value={contact.phone} onChange={handleChange} placeholder="Phone" required />
      <button className="btn btn-primary">Add</button>
    </form>
  );
}
