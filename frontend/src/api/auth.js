// src/auth.js
import axios from "axios";

// Axios instance for backend API
const API = axios.create({
  baseURL: "http://localhost:5000/api", // your backend URL
});

// Automatically attach JWT to all requests if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// --------------------
// OTP Authentication
// --------------------
export const requestOtp = async (email, name) => {
  try {
    const res = await API.post("/auth/request-otp", { email, name });
    return res.data; // { message: "OTP sent successfully" }
  } catch (err) {
    console.error("Request OTP error:", err.response?.data?.message || err.message);
    throw err;
  }
};

export const verifyOtp = async (email, otp) => {
  try {
    const res = await API.post("/auth/verify-otp", {
      email,
      otp: otp.toString().trim(), // remove spaces & ensure string
    });
    // Save JWT in localStorage
    localStorage.setItem("token", res.data.token);
    return res.data.user; // return logged-in user
  } catch (err) {
    console.error("Verify OTP error:", err.response?.data?.message || err.message);
    throw err;
  }
};

// --------------------
// Google OAuth Login
// --------------------
export const startGoogleLogin = () => {
  // Redirect user to backend Google login
  window.location.href = "http://localhost:5000/api/auth/google";
};

// Call this on your frontend "welcome" page after Google redirect
export const handleGoogleRedirect = () => {
  const params = new URLSearchParams(window.location.search);
  const token = params.get("token");
  if (token) {
    localStorage.setItem("token", token);
    return token;
  }
  return null;
};

export default API;
