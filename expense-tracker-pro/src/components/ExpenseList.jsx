import { useState, useEffect } from 'react';
import { db } from '../firebase/firebase'; 
import { collection, query, where, onSnapshot, doc, deleteDoc } from 'firebase/firestore';

export const ExpenseList = ({ user }) => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
    
  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    };

    setLoading(true);
    // 1. Create a simplified query that ONLY filters, without ordering.
    // This type of query does not require a composite index.
    const q = query(
      collection(db, 'expenses'), 
      where("userId", "==", user.uid)
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const expensesData = [];
      querySnapshot.forEach((doc) => {
        expensesData.push({ ...doc.data(), id: doc.id });
      });

      // 2. Sort the data on the client-side after it's been fetched.
      // We sort in descending order based on the 'createdAt' timestamp.
      const sortedExpenses = expensesData.sort((a, b) => {
        const dateA = a.createdAt?.toDate() || 0;
        const dateB = b.createdAt?.toDate() || 0;
        return dateB - dateA;
      });
      
      setExpenses(sortedExpenses);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching expenses: ", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, 'expenses', id));
    } catch (error) {
      console.error("Error removing document: ", error);
      alert("Failed to delete expense.");
    }
  };

  if (loading) {
    return <p className="text-center">Loading expenses...</p>;
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
       <h2 className="text-xl font-semibold mb-4 text-gray-700">Your Expenses 📊</h2>
       {expenses.length === 0 ? (
         <p className="text-gray-500">No expenses recorded yet. Add one above!</p>
       ) : (
        <ul className="space-y-3">
            {expenses.map((expense) => (
            <li key={expense.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div>
                    <span className="font-medium text-gray-800">{expense.description}</span>
                    {/* Ensure createdAt exists before trying to convert it */}
                    {expense.createdAt && (
                        <p className="text-sm text-gray-500">{new Date(expense.createdAt.toDate()).toLocaleDateString()}</p>
                    )}
                </div>
                <div className="flex items-center gap-4">
                    <span className="font-bold text-lg text-gray-800">${expense.amount.toFixed(2)}</span>
                    <button onClick={() => handleDelete(expense.id)} className="text-red-500 hover:text-red-700 font-bold text-xl">&times;</button>
                </div>
            </li>
            ))}
        </ul>
       )}
    </div>
  );
};

