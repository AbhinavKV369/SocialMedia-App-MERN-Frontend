import React, { useEffect, useState } from "react";
import { verifyOtp } from "../../api/authApi";
import { useLocation, useNavigate } from "react-router-dom";

export default function VerifyOTP() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const email = state?.email;
  const userId = state?.userId;

  const [otp, setOtp] = useState("");
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🔒 prevent direct access
  useEffect(() => {
    if (!email || !userId) {
      navigate("/register", { replace: true });
    }
  }, [email, userId, navigate]);

  const submit = async (e) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);

    try {
      await verifyOtp({ userId, otp });
      navigate("/login", { replace: true });
    } catch (error) {
      setErr(error.response?.data?.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-sm space-y-6 border border-gray-200 p-8 rounded-xl shadow-sm">
        <h1 className="text-2xl font-semibold">Verify your email</h1>

        <p className="text-sm text-gray-500">
          Enter the 6-digit OTP sent to <br />
          <span className="font-medium text-black">{email}</span>
        </p>

        <input
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
          placeholder="Enter OTP"
          className="w-full text-center tracking-widest text-lg border border-gray-300 rounded-md py-3 focus:outline-none focus:ring-1 focus:ring-black"
          required
        />

        {err && <p className="text-sm text-red-600">{err}</p>}

        <button
          disabled={loading}
          className="w-full py-3 bg-black text-white rounded-md hover:bg-gray-900 disabled:opacity-60">
          {loading ? "Verifying..." : "Verify OTP"}
        </button>

        <p
          className="text-sm text-gray-500 text-center cursor-pointer hover:text-black"
          onClick={() => navigate("/login")}>
          Back to login
        </p>
      </form>
    </div>
  );
}
