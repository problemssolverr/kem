// pages/Login.jsx
import React, { useEffect, useState } from "react";
import { auth } from "../firebase";
import {
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) navigate("/dashboard"); // redirect if logged in
    });
    return () => unsub();
  }, [navigate]);

  const handleLogin = async () => {
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      navigate("/dashboard");
    } catch (err) {
      console.error("Login failed:", err);
      alert("❌ Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <button
        onClick={handleLogin}
        disabled={loading}
        className="bg-red-600 text-white px-6 py-3 rounded-lg shadow hover:bg-red-700 disabled:opacity-50"
      >
        {loading ? "Signing in..." : "Sign in with Google"}
      </button>
    </div>
  );
}
