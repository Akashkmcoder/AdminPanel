import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function AdminNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 z-50 w-full h-16 
      bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 
      shadow-lg flex items-center justify-between px-4 md:px-8"
    >
      {/* Left Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-indigo-600 font-bold">
          S
        </div>
        <h1 className="text-xl font-semibold text-white hidden sm:block">
          Studyhubnotes
        </h1>
      </div>

      {/* Profile */}
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-indigo-600 font-semibold">
            A
          </div>
          <ChevronDown size={18} className="text-white hidden sm:block" />
        </button>

        {open && (
          <div className="absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-xl z-50">
            <div className="px-4 py-3 border-b">
              <p className="font-semibold">Akash Kumar</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
            <ul className="text-sm">
              <li className="px-4 py-2 hover:bg-indigo-50 cursor-pointer">
                Profile
              </li>
              <li className="px-4 py-2 hover:bg-indigo-50 cursor-pointer">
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
