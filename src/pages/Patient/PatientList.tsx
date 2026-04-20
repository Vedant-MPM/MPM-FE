import { useEffect, useState } from "react";

export default function PatientList() {
//   const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔹 Mock API call (replace with your real API)
  const fetchPatients = async () => {
    setLoading(true);
    // try {
    //   // Example:
    //   // const res = await fetch("/api/patient");
    //   // const data = await res.json();

    //   const data = [
    //     { id: 1, name: "John Doe", age: 32, gender: "Male" },
    //     { id: 2, name: "Jane Smith", age: 28, gender: "Female" },
    //     { id: 3, name: "Robert Brown", age: 45, gender: "Male" },
    //   ];

    //   setPatients(data);
    // } catch (error) {
    //   console.error("Error fetching patients", error);
    // } finally {
    //   setLoading(false);
    // }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  return (
    <div className="bg-white p-4 rounded shadow">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Patient List</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          + Add Patient
        </button>
      </div>

      {/* Table */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="w-full border border-gray-200">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-2 border">ID</th>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Age</th>
              <th className="p-2 border">Gender</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>

          {/* <tbody>
            {patients.map((patient) => (
              <tr key={patient.id} className="hover:bg-gray-50">
                <td className="p-2 border">{patient.id}</td>
                <td className="p-2 border">{patient.name}</td>
                <td className="p-2 border">{patient.age}</td>
                <td className="p-2 border">{patient.gender}</td>
                <td className="p-2 border">
                  <button className="text-blue-600 mr-2">View</button>
                  <button className="text-green-600 mr-2">Edit</button>
                  <button className="text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody> */}
        </table>
      )}
    </div>
  );
}