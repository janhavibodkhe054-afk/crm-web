export default function UserList() {
  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">User Master</h1>
        <button className="bg-teal-700 text-white px-4 py-2 rounded">
          + Add User
        </button>
      </div>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Role</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border p-2">Admin User</td>
            <td className="border p-2">admin@crm.com</td>
            <td className="border p-2">Admin</td>
            <td className="border p-2">Active</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
