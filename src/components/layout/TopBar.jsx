import { Search, Bell } from "lucide-react";

export default function TopBar() {
  return (
    <div className="flex items-center justify-between px-4 py-4 border-b border-gray-800">
      <div className="flex items-center bg-orange-200 rounded-full px-2 py-2 w-full mr-3">
        <Search size={18} className="text-orange-400" />
        <input
          type="text"
          placeholder="Search people"
          className="bg-transparent outline-none text-sm ml-2 w-full"
        />
      </div>

      <Bell className="cursor-pointer" />
    </div>
  );
}
