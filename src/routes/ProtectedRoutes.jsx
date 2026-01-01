import React from 'react'
import { Navigate, Outlet } from "react-router-dom"
import { useAuthContext } from '../hooks/useAuth';
import Loader from '../components/ui/Loader';

const ProtectedRoutes = () => {
  const {user,loading} = useAuthContext();
  if(loading) return <Loader/>
  if(!user) return <Navigate to="/login" replace/>
  return <Outlet/>;
}

export default ProtectedRoutes;