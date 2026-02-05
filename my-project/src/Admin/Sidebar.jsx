import {
  LayoutDashboard,
  Users,
  BookOpen,
  GraduationCap,
  Laptop,
  Folder,
  StickyNote,
} from "lucide-react";
import { NavLink } from "react-router-dom";

export default function AdminSidebar() {
  const menus = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
    { name: "Users", icon: Users, path: "/admin/users" },
    { name: "School Education", icon: BookOpen, path: "/admin/school" },
    { name: "College / University", icon: GraduationCap, path: "/admin/college" },
    { name: "Skill & IT Courses", icon: Laptop, path: "/admin/skills" },
    { name: "Study Resources", icon: Folder, path: "/admin/resources" },
    { name: "Notes", icon: StickyNote, path: "/admin/notes" },
  ];

  return (
    <aside className="h-screen w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white fixed left-0 top-16">
      <nav className="p-4 space-y-2 text-sm mt-4">
        {menus.map((menu) => {
          const Icon = menu.icon;
          return (
            <NavLink
              key={menu.path}
              to={menu.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition
                ${isActive ? "bg-indigo-600" : "hover:bg-slate-700"}`
              }
            >
              <Icon size={18} />
              <span>{menu.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
