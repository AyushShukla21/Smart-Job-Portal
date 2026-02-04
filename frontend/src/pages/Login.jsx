import React, { useState } from "react";
import API from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
  try {
    const res = await API.post("/auth/login", { email, password });

    // 1️⃣ Save token
    localStorage.setItem("token", res.data.token);

    // 2️⃣ Save role (candidate / recruiter)
    localStorage.setItem("role", res.data.user.role);

    // 3️⃣ Redirect based on role
    if (res.data.user.role === "recruiter") {
      window.location.href = "/applicants";
    } else {
      window.location.href = "/jobs";
    }
  } catch {
    alert("Login failed");
  }
};


return (
  <div className="min-h-screen flex items-center justify-center bg-darkbg">
    <div className="w-full max-w-md bg-darkcard rounded-xl shadow-xl p-8">
      <h1 className="text-2xl font-bold text-center text-textlight mb-6">
        Smart Job Portal
      </h1>

      <div className="mb-4">
        <label className="block text-textmuted mb-1">Email</label>
        <input
          className="w-full bg-darkbg text-textlight border border-primary rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
          placeholder="Enter email"
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="mb-6">
        <label className="block text-textmuted mb-1">Password</label>
        <input
          type="password"
          className="w-full bg-darkbg text-textlight border border-primary rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
          placeholder="Enter password"
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button
        onClick={handleLogin}
        className="w-full bg-accent text-white py-2 rounded-lg font-semibold hover:opacity-90 transition"
      >
        Login
      </button>
    </div>
  </div>
);

}

export default Login;
