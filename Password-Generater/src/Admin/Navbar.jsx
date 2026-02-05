import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function AdminNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full h-16 bg-white shadow-md flex items-center justify-between px-4 md:px-8">
      
      {/* Left Logo Section */}
      <div className="flex items-center gap-3">
        {/* Logo Circle */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
          S
        </div>

        {/* Brand Name */}
        <h1 className="text-xl font-semibold text-gray-800 hidden sm:block">
          Studyhubnotes
        </h1>
      </div>

      {/* Right Profile Section */}
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 focus:outline-none"
        >
          {/* Profile Image */}
          <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-indigo-500 flex items-center justify-center text-gray-700 font-semibold">
            A
          </div>
          <ChevronDown size={18} className="text-gray-600 hidden sm:block" />
        </button>

        {/* Dropdown */}
        {open && (
          <div className="absolute right-0 mt-3 w-48 bg-white rounded-lg shadow-lg border overflow-hidden z-50">
            <div className="px-4 py-3 border-b">
              <p className="text-sm font-medium text-gray-800">
                Akash Kumar
              </p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>

            <ul className="text-sm text-gray-700">
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                Profile
              </li>
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                Settings
              </li>
              <li className="px-4 py-2 hover:bg-red-100 text-red-600 cursor-pointer">
                Logout
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}
