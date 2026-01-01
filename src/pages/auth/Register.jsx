import React, { useState } from "react";
import { register } from "../../api/authApi";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [err, setErr] = useState(null);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr(null);

    try {
    const res = await register(form);

      navigate("/verify-otp", {
        state: { email: form.email,userId:res.data.userId },
      });
    } catch (error) {
      setErr(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-white">
      {/* LEFT IMAGE */}
      <div className="hidden md:flex bg-black">
        <img
          src="https://images.unsplash.com/photo-1611162616475-46b635cb6868"
          alt="register"
          className="w-full h-full object-cover opacity-90"
        />
      </div>

      {/* FORM */}
      <div className="flex items-center justify-center px-6">
        <form onSubmit={submit} className="w-full max-w-sm space-y-6">
          <h1 className="text-3xl font-semibold tracking-tight">
            Create account
          </h1>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Username"
              required
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              className="w-full border border-gray-300 px-4 py-3 rounded-md focus:ring-1 focus:ring-black outline-none"
            />

            <input
              type="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border border-gray-300 px-4 py-3 rounded-md focus:ring-1 focus:ring-black outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full border border-gray-300 px-4 py-3 rounded-md focus:ring-1 focus:ring-black outline-none"
            />
          </div>

          {err && <p className="text-sm text-red-600">{err}</p>}

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-md hover:bg-gray-900 transition">
            Register
          </button>

          <p className="text-sm text-gray-500 text-center">
            Already have an account?{" "}
            <span
              className="text-black cursor-pointer font-medium"
              onClick={() => navigate("/login")}>
              Log in
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
