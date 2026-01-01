import { Home, Flame, MessageCircle, User, Plus } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

const navLinks = [
  { to: "/", icon: Home },
  { to: "/trending", icon: Flame },
  { to: "/messages", icon: MessageCircle },
  { to: "/profile", icon: User },
];

export default function BottomNav() {
  const navigate = useNavigate();

  const handleAddClick = () => {
    // Navigate to Add Post page (create this route later)
    navigate("/add-post");
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 
                 flex justify-around items-center 
                 h-16 bg-black border-t border-gray-800 px-4">
      {navLinks.slice(0, 2).map((nav, index) => {
        const to = nav.to;
        const Icon = nav.icon;
        return (
          <NavLink
            key={index}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center
               ${isActive ? "text-orange-700" : "text-orange-200"}`
            }>
            <Icon />
          </NavLink>
        );
      })}

      {/* Add Icon in the center */}
      <button
        onClick={handleAddClick}
        className="flex items-center justify-center 
                   bg-orange-500 text-black 
                   rounded-full w-12 h-12 
                   -mt-6 shadow-lg">
        <Plus size={24} />
      </button>

      {navLinks.slice(2).map((nav, index) => {
        const to = nav.to;
        const Icon = nav.icon;
        return (
          <NavLink
            key={index}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center
               ${isActive ? "text-orange-700" : "text-orange-200"}`
            }>
            <Icon />
          </NavLink>
        );
      })}
    </nav>
  );
}
