import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { forgotPassword } from "../../api/authApi";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await forgotPassword({ email });
      navigate("/reset-password", { state: { email } });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white text-black">
      {/* LEFT IMAGE */}
      <div className="hidden md:flex w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1520975916090-3105956dac38"
          alt="forgot-password"
          className="absolute inset-0 w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* RIGHT FORM */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-6">
        <form onSubmit={submit} className="w-full max-w-sm space-y-6">
          <h1 className="text-3xl font-semibold">Forgot password</h1>
          <p className="text-sm text-gray-500">
            Enter your email or phone to receive an OTP
          </p>

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email or phone"
            required
            className="w-full border-b border-gray-300 py-3 outline-none focus:border-black"
          />

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-black text-white rounded-md hover:bg-gray-900 disabled:opacity-60">
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>

          <p
            className="text-sm text-gray-500 cursor-pointer hover:text-black text-center"
            onClick={() => navigate("/login")}>
            Back to login
          </p>
        </form>
      </div>
    </div>
  );
}
