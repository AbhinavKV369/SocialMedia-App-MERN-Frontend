import React from 'react'
import { Outlet } from "react-router-dom";

import TopBar from "../components/layout/TopBar";
import BottomNav from '../components/layout/BottomNav';


const MainLayout = () => {
  return (
    <div className="flex flex-col h-screen bg-black text-white">
      {/* Top Search + Notification */}
      <TopBar/>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>

      {/* Bottom navigation */}
      <BottomNav />
    </div>
  );
}

export default MainLayout