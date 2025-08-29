import { useState, useEffect } from "react";
import { requestOtp, verifyOtp, startGoogleLogin, handleGoogleRedirect } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import Spinner from "../components/Spinner";

export default function AuthPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = handleGoogleRedirect();
    if (token) {
      login(token);
      window.location.href = "/welcome";
    }
  }, []);

  const handleRequestOtp = async () => {
    setLoading(true);
    try {
      await requestOtp(email, name);
      setStep(2);
      setMessage("OTP sent! Check your email.");
    } catch (err) {
      setMessage(err.response?.data?.message || err.message);
    }
    setLoading(false);
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    try {
      const user = await verifyOtp(email, otp);
      const token = localStorage.getItem("token");
      login(token);
      window.location.href = "/welcome";
    } catch (err) {
      setMessage(err.response?.data?.message || err.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-500 p-4">
      <div className="bg-white shadow-lg rounded-xl p-8 max-w-md w-full">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Login / Signup</h2>
        {message && <p className="mb-4 text-center text-red-500">{message}</p>}

        {loading && <Spinner />}

        {!loading && step === 1 && (
          <div className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Full Name"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <button
              onClick={handleRequestOtp}
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Request OTP
            </button>
          </div>
        )}

        {!loading && step === 2 && (
          <div className="space-y-4">
            <input
              type="text"
              value={otp}
              onChange={e => setOtp(e.target.value)}
              placeholder="Enter OTP"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <button
              onClick={handleVerifyOtp}
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
            >
              Verify OTP
            </button>
          </div>
        )}

        {!loading && (
          <div className="mt-6 text-center">
            <p className="text-gray-500 mb-2">Or continue with</p>
            <button
              onClick={startGoogleLogin}
              className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
            >
              Google
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
