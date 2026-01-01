import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../../hooks/useAuth.jsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);

  const { login } = useAuthContext();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr(null);

    try {
      await login(email, password);
      navigate("/");
    } catch (error) {
      const message = error.response?.data?.message;
      const userId = error.response?.data?.userId;

      if (message?.toLowerCase().includes("verify")) {
        navigate("/verify-otp", { state: { email, userId } });
      } else {
        setErr(message || "Login failed");
      }
    }
  };

  return (
    <div className="min-h-screen flex bg-white text-black">
      {/* LEFT IMAGE */}
      <div className="hidden md:flex w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1520975916090-3105956dac38"
          alt="login"
          className="absolute inset-0 w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* RIGHT FORM */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-6">
        <form onSubmit={submit} className="w-full max-w-sm space-y-6">
          <h1 className="text-3xl font-semibold">Welcome back</h1>
          <p className="text-sm text-gray-500">Sign in to continue</p>

          <div className="space-y-4">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              type="email"
              autoComplete="email"
              required
              className="w-full border-b border-gray-300 py-3 outline-none focus:border-black"
            />

            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              required
              className="w-full border-b border-gray-300 py-3 outline-none focus:border-black"
            />
          </div>

          {err && <p className="text-sm text-red-600">{err}</p>}

          <button
            type="submit"
            className="w-full py-3 bg-black text-white rounded-md hover:bg-gray-900">
            Login
          </button>

          <div className="text-center space-y-2">
            <p
              className="text-sm text-gray-500 cursor-pointer hover:text-black"
              onClick={() => navigate("/forgot-password")}>
              Forgot password?
            </p>

            <p className="text-sm text-gray-500">
              Don&apos;t have an account?{" "}
              <span
                className="text-black cursor-pointer font-medium"
                onClick={() => navigate("/register")}>
                Register
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
