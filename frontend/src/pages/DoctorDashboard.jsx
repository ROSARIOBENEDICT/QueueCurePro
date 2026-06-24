import { useState } from "react";

function DoctorDashboard({ patients }) {
  const [selectedDoctor, setSelectedDoctor] = useState("Dr. Kumar");

  const doctorPatients = patients.filter(
    (p) => p.doctor === selectedDoctor
  );

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Doctor Dashboard
      </h1>

      {/* Doctor Selector */}
      <div className="mb-4">
        <select
          value={selectedDoctor}
          onChange={(e) => setSelectedDoctor(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="Dr. Kumar">Dr. Kumar</option>
          <option value="Dr. Priya">Dr. Priya</option>
          <option value="Dr. Raj">Dr. Raj</option>
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">

        <table className="w-full">

          <thead>
            <tr className="border-b">
              <th>Token</th>
              <th>Name</th>
              <th>Doctor</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {doctorPatients.map((patient) => (
              <tr
                key={patient.token}
                className="text-center border-b"
              >
                <td>{patient.token}</td>
                <td>{patient.name}</td>
                <td>{patient.doctor}</td>
                <td>{patient.status}</td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>
    </div>
  );
}

export default DoctorDashboard;