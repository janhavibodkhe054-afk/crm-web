import { useState } from "react";
import ClientForm from "./ClientForm";

export default function ClientList() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="bg-white p-6 rounded shadow">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Client Master</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-teal-700 text-white px-4 py-2 rounded"
        >
          + Add Client
        </button>
      </div>

      {/* Table */}
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Client Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Mobile</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border p-2">ABC Pvt Ltd</td>
            <td className="border p-2">abc@gmail.com</td>
            <td className="border p-2">9876543210</td>
            <td className="border p-2">Active</td>
          </tr>
        </tbody>
      </table>

      {/* Form Modal */}
      {showForm && <ClientForm onClose={() => setShowForm(false)} />}
    </div>
  );
}
