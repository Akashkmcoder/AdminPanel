export default function Dashboard() {
  return (
    <div className="p-6 w-500 min-h-full ml-64 mr-0 mt-16">

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card title="Total Blogs" value="0" bg="bg-blue-100" />
        <Card title="Published" value="0" bg="bg-green-100" />
        <Card title="Drafts" value="0" bg="bg-yellow-100" />
        <Card title="Soft Deleted" value="0" bg="bg-red-100" />
      </div>

      {/* TABLE */}
      <div className="bg-white/70 backdrop-blur-lg rounded-xl shadow p-4 overflow-x-auto">
        <h2 className="font-semibold mb-4">Latest Users</h2>

        <table className="w-full text-sm">
          <thead className="border-b">
            <tr className="text-left">
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={i} className="border-b last:border-none">
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      u.role === "Admin" ? "bg-blue-200" : "bg-gray-200"
                    }`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="text-right">
                  <button className="bg-red-500 text-white px-3 py-1 rounded-md">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

function Card({ title, value, bg }) {
  return (
    <div className={`${bg} p-4 rounded-xl shadow`}>
      <p className="text-sm">{title}</p>
      <h2 className="text-2xl font-bold">{value}</h2>
    </div>
  );
}

const users = [
  { name: "Akash Maurya", email: "akashkumar123@gmail.com", role: "Admin" },
  { name: "Ashutosh Maurya", email: "ashutoshmaurya323@gmail.com", role: "Admin" },
  { name: "Ritesh Maurya", email: "riteshkumar2345@gmail.com", role: "Admin" },
  { name: "Priya Maurya", email: "priyakumari2345@gmail.com", role: "User" },
  { name: "Aaruhi Maurya", email: "aaruhikumari2345@gmail.com", role: "User" },
];
