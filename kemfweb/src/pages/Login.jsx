// src/pages/Login.jsx
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase/firebase";
import { useLocation, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const loginWithGoogle = async () => {
    try {
      await signInWithPopup(auth, provider);
      navigate(from, { replace: true }); // 👈 Redirect back to where user came from
    } catch (err) {
      console.error("Login failed:", err.message);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md text-center">
        <h1 className="text-2xl font-bold mb-4">Login</h1>
        <p className="mb-6 text-gray-600">Sign in with Google to continue.</p>
        <button
          onClick={loginWithGoogle}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Login with Google
        </button>
      </div>
    </div>
  );
}
