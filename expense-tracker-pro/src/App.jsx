import { useState, useEffect } from "react";
import { auth } from "./firebase/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { Auth } from "./components/Auth";
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // onAuthStateChanged returns an unsubscriber function that we can use for cleanup
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    // Cleanup subscription on component unmount
    return () => unsubscribe();
  }, []);

  // Show a loading indicator while checking for user authentication state
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <header className="bg-white shadow-md">
        <div className="container mx-auto p-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">Expense Tracker Pro 💸</h1>
            {/* Auth component is part of the header for easy access */}
            <Auth user={user} setUser={setUser} />
        </div>
      </header>
      <main className="container mx-auto p-4 mt-6">
        {user ? (
          // If the user is logged in, show the form and the list
          <div className="grid md:grid-cols-2 gap-8">
            <ExpenseForm user={user} />
            <ExpenseList user={user} />
          </div>
        ) : (
          // If the user is logged out, show a welcome message
          <div className="text-center text-gray-600 mt-10 bg-white p-8 rounded-lg shadow-md max-w-md mx-auto">
            <h2 className="text-2xl font-semibold mb-4">Welcome!</h2>
            <p>Please sign in with your Google account to start managing your expenses.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

