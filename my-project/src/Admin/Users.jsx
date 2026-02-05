export default function Users() {
  return (
    <div className="p-6 w-500 min-h-full ml-64 mr-0 mt-16 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')] bg-cover bg-center">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-black">Users</h1>
        <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm shadow">
          Total Users: {users.length}
        </span>
      </div>

      {/* USERS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {users.map((user, i) => (
          <UserCard key={i} user={user} />
        ))}
      </div>

    </div>
  );
}

/* ================= CARD ================= */

function UserCard({ user }) {
  return (
    <div className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-2xl p-5 shadow-lg hover:shadow-2xl transition duration-300">

      {/* TOP */}
      <div className="flex justify-between items-start mb-3">
        <div>
          <h2 className="text-lg font-semibold text-black">
            {user.name}
          </h2>
          <p className="text-sm text-gray-800">
            {user.email}
          </p>
        </div>

        <span className="text-green-600 text-sm font-medium">
          ● Active
        </span>
      </div>

      {/* ROLE */}
      <p className="text-sm text-gray-900 mb-4">
        Role: <span className="font-semibold">{user.role}</span>
      </p>

      {/* ACTIONS */}
      <div className="flex gap-3">
        <button className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-yellow-500 hover:bg-yellow-600 transition">
          Block
        </button>

        <button className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-red-500 hover:bg-red-600 transition">
          Delete
        </button>
      </div>

    </div>
  );
}

/* ================= DATA ================= */

const users = [
  {
    name: "Ashutosh Maurya",
    email: "ashutoshmaurya2333@gmail.com",
    role: "Student",
  },
  {
    name: "AkaSh Maurya",
    email: "akashmaurya32332@gmail.com",
    role: "Teacher",
  },
  {
    name: "Ritesh Maurya",
    email: "riteshmaurya32442@gmail.com",
    role: "Student",
  },
];
