import { useState } from 'react';
import { auth } from '../firebase/firebase';
import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile // To set display name on signup
} from 'firebase/auth';

// This component handles all user authentication logic.
export const Auth = ({ user }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      setError('');
      await signInWithPopup(auth, provider);
    } catch (err) {
      console.error("Error signing in with Google: ", err);
      setError(err.message);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Error signing out: ", err);
      setError(err.message);
    }
  };

  const handleEmailPasswordSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (isSignUp) {
      // Handle User Signup
      if (!displayName) {
        setError("Please enter a display name.");
        return;
      }
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: displayName });
        // onAuthStateChanged in App.jsx will handle redirecting the user.
      } catch (err) {
        console.error("Error signing up: ", err.code, err.message);
        setError(err.message);
      }
    } else {
      // Handle User Login
      try {
        await signInWithEmailAndPassword(auth, email, password);
      } catch (err) {
        console.error("Error logging in: ", err.code, err.message);
        setError(err.message);
      }
    }
  };

  // If user is logged in, show their info and a sign-out button
  if (user) {
    return (
      <div className="flex items-center gap-4">
        <img src={user.photoURL || `https://api.dicebear.com/8.x/initials/svg?seed=${user.displayName}`} alt="User profile" className="w-10 h-10 rounded-full bg-gray-200" />
        <div>
            <p className="font-semibold text-sm">{user.displayName}</p>
            <button onClick={handleSignOut} className="text-xs text-red-500 hover:underline">
                Sign Out
            </button>
        </div>
      </div>
    );
  }

  // If logged out, show the login/signup form
  return (
    <div className="p-4 bg-white rounded-lg shadow-lg max-w-sm mx-auto">
      <h2 className="text-xl font-bold text-center mb-4">{isSignUp ? 'Create Account' : 'Sign In'}</h2>
      <form onSubmit={handleEmailPasswordSubmit}>
        {isSignUp && (
          <div className="mb-4">
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Display Name"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
        )}
        <div className="mb-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div className="mb-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors">
          {isSignUp ? 'Sign Up' : 'Sign In'}
        </button>
      </form>

      <div className="my-4 flex items-center">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-2 text-gray-500 text-sm">OR</span>
          <div className="flex-grow border-t border-gray-300"></div>
      </div>

      <button onClick={handleGoogleSignIn} className="w-full bg-white border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google icon" className="w-5 h-5" />
        Sign In with Google
      </button>

      <p className="text-center text-sm mt-4">
        {isSignUp ? 'Already have an account?' : "Don't have an account?"}
        <button onClick={() => setIsSignUp(!isSignUp)} className="text-blue-500 hover:underline ml-1">
          {isSignUp ? 'Sign In' : 'Sign Up'}
        </button>
      </p>
    </div>
  );
};

