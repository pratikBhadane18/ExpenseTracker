import { useState } from 'react';
import { db } from '../firebase/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export const ExpenseForm = ({ user }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  // Handles the form submission to add a new expense
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description || !amount) {
      alert("Please fill out both fields.");
      return;
    }

    try {
      // Add a new document to the 'expenses' collection
      await addDoc(collection(db, 'expenses'), {
        description: description,
        amount: parseFloat(amount),
        createdAt: serverTimestamp(), // Use server's timestamp for consistency
        userId: user.uid, // Link the expense to the logged-in user
      });
      
      // Clear the form fields after successful submission
      setDescription('');
      setAmount('');
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Failed to add expense.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white rounded-lg shadow-md mb-8">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">Add New Expense</h2>
      <div className="mb-4">
        <label htmlFor="description" className="block text-sm font-medium text-gray-600 mb-1">Description</label>
        <input
          id="description"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g., Coffee with friends"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      <div className="mb-4">
        <label htmlFor="amount" className="block text-sm font-medium text-gray-600 mb-1">Amount ($)</label>
        <input
          id="amount"
          type="number"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      <button type="submit" className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors font-semibold">
        Add Expense
      </button>
    </form>
  );
};
