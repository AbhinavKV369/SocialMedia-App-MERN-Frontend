// useAuth.jsx
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext"; // ← correct import

export const useAuthContext = () => {
  const context = useContext(AuthContext); // ← use context object
  if (!context)
    throw new Error("useAuthContext must be used inside AuthProvider");
  return context;
};
