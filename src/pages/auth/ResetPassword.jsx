import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { resetPassword } from "../../api/authApi";

export default function ResetPassword() {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!email) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Invalid request. Please start from forgot password.</p>
      </div>
    );
  }

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await resetPassword({
        emailOrPhone: email,
        otp,
        newPassword: password,
      });

      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Reset failed");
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
          alt="reset-password"
          className="absolute inset-0 w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* RIGHT FORM */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-6">
        <form onSubmit={submit} className="w-full max-w-sm space-y-6">
          <h1 className="text-3xl font-semibold">Reset password</h1>
          <p className="text-sm text-gray-500">
            OTP sent to <span className="font-medium">{email}</span>
          </p>

          <input
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            required
            className="w-full border-b border-gray-300 py-3 outline-none focus:border-black"
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="New password"
            required
            className="w-full border-b border-gray-300 py-3 outline-none focus:border-black"
          />

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-black text-white rounded-md hover:bg-gray-900 disabled:opacity-60">
            {loading ? "Resetting..." : "Reset Password"}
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
