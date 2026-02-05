import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Admin/Navbar";
import Sidebar from "./Admin/Sidebar";
import Dashboard from "./Admin/Dashboard";
import Users from "./Admin/Users";
import SchoolEducation from "./Admin/SchoolEducation";
import CollegeUniversity from "./Admin/CollegeUniversity";

function App() {
  return (
    <>
      <Navbar />
      <Sidebar />

      <Routes>
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/users" element={<Users />} />
        <Route path="/admin/school" element={<SchoolEducation />} />
        <Route
          path="/admin/college"
          element={<CollegeUniversity />}
        />

        {/* default redirect */}
        <Route
          path="/admin"
          element={<Navigate to="/admin/dashboard" />}
        />
      </Routes>
    </>
  );
}

export default App;
