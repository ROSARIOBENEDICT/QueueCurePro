import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
function Receptionist({
  patients,
  setPatients
}) {
  const [patientName, setPatientName] = useState("");
  const [doctor, setDoctor] = useState("Dr. Kumar");
  const [searchTerm, setSearchTerm] = useState("");
  const [announcement, setAnnouncement] = useState(
  "Welcome to QueueCure Pro"
);
const [isEmergency, setIsEmergency] = useState(false);
 
  const addPatient = () => {
    if (patientName.trim() === "") {
      alert("Enter patient name");
      return;
    }

    const nextNumber = patients.length + 1;

    const token =
      "A" + String(nextNumber).padStart(2, "0");

   const newPatient = {
  token,
  name: patientName,
  doctor,
  status: "Waiting",
  emergency: isEmergency,
};


    setPatients([...patients, newPatient]);

    setPatientName("");
    setIsEmergency(false);
  };
  const callNextPatient = () => {
  const updatedPatients = [...patients];

  const activePatient = updatedPatients.find(
    (p) => p.status === "In Progress"
  );

  if (activePatient) {
    alert("Patient already in progress");
    return;
  }

  const emergencyPatient = updatedPatients.find(
    (p) =>
      p.status === "Waiting" &&
      p.emergency
  );

  if (emergencyPatient) {
    emergencyPatient.status = "In Progress";
    setPatients(updatedPatients);
    return;
  }

  const normalPatient = updatedPatients.find(
    (p) => p.status === "Waiting"
  );

  if (normalPatient) {
    normalPatient.status = "In Progress";
    setPatients(updatedPatients);
  }
};
const completePatient = () => {
  const updatedPatients = [...patients];

  const activePatient = updatedPatients.find(
    (p) => p.status === "In Progress"
  );

  if (!activePatient) {
    alert("No patient in progress");
    return;
  }

  activePatient.status = "Completed";

  const nextPatient = updatedPatients.find(
    (p) => p.status === "Waiting"
  );

  if (nextPatient) {
    nextPatient.status = "In Progress";
  }

  setPatients(updatedPatients);
};
const deletePatient = (token) => {
  const updatedPatients = patients.filter(
    (patient) => patient.token !== token
  );

  setPatients(updatedPatients);
};
const moveToRecall = (token) => {
  const updatedPatients = [...patients];

  const patient = updatedPatients.find(
    (p) => p.token === token
  );

  if (patient) {
    patient.status = "Recall";
  }

  setPatients(updatedPatients);
};
  return (
    <div className="min-h-screen bg-slate-100">

      <nav className="bg-blue-600 text-white p-4 shadow-lg">
        <h1 className="text-3xl font-bold">
          QueueCure Pro
        </h1>
      </nav>

      <div className="p-6">

        <h1 className="text-3xl font-bold mb-6">
          Receptionist Dashboard
        </h1>
        {
  patients.some(
    (p) =>
      p.emergency &&
      p.status !== "Completed"
  ) && (

    <div className="bg-red-600 text-white p-4 rounded-xl mb-6 shadow-lg">

      <h2 className="text-xl font-bold">
        🚨 EMERGENCY PATIENT WAITING
      </h2>

      <p>
        Please prioritize emergency cases.
      </p>

    </div>

  )
}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

  <div className="bg-blue-600 text-white p-5 rounded-xl shadow-lg">
    <h3>Total Patients</h3>
    <p className="text-3xl font-bold">
      {patients.length}
    </p>
  </div>

  <div className="bg-yellow-500 text-white p-5 rounded-xl shadow-lg">
    <h3>Waiting</h3>
    <p className="text-3xl font-bold">
      {
        patients.filter(
          p => p.status === "Waiting"
        ).length
      }
    </p>
  </div>
<div className="bg-purple-600 text-white p-5 rounded-xl shadow-lg">
  <h3>Completed</h3>
  <p className="text-3xl font-bold">
    {
      patients.filter(
        p => p.status === "Completed"
      ).length
    }
  </p>
</div>

<div className="bg-red-600 text-white p-5 rounded-xl shadow-lg">
  <h3>Emergency</h3>
  <p className="text-3xl font-bold">
    {
      patients.filter(
        p => p.emergency
      ).length
    }
  </p>
</div>
<div className="bg-indigo-600 text-white p-5 rounded-xl shadow-lg">
  <h3>Dr. Kumar Patients</h3>
  <p className="text-3xl font-bold">
    {
      patients.filter(
        p => p.doctor === "Dr. Kumar"
      ).length
    }
  </p>
</div>

</div>
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">

          <h2 className="text-xl font-semibold mb-4">
            Add Patient
          </h2>

          <input
            type="text"
            placeholder="Patient Name"
            value={patientName}
            onChange={(e) =>
              setPatientName(e.target.value)
            }
            className="border p-3 rounded w-full mb-3"
          />

          <select
            value={doctor}
            onChange={(e) =>
              setDoctor(e.target.value)
            }
            className="border p-3 rounded w-full mb-3"
          >
            <option>Dr. Kumar</option>
            <option>Dr. Priya</option>
            <option>Dr. Raj</option>
          </select>
          <div className="mb-4">
  <label className="flex items-center gap-2">
    <input
      type="checkbox"
      checked={isEmergency}
      onChange={(e) =>
        setIsEmergency(e.target.checked)
      }
    />
    Emergency Patient 🔴
  </label>
</div>

          <button
            onClick={addPatient}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Add Patient
          </button>

        </div>
        <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 mb-6 rounded">

  <h3 className="font-bold mb-2">
    Hospital Announcement
  </h3>

  <input
    type="text"
    value={announcement}
    onChange={(e) =>
      setAnnouncement(e.target.value)
    }
    className="border p-2 rounded w-full"
  />

</div>

        <div className="bg-white rounded-xl shadow-md p-6">

          <h2 className="text-xl font-semibold mb-4">
            Current Queue
          </h2>
          <input
  type="text"
  placeholder="Search Patient..."
  value={searchTerm}
  onChange={(e) =>
    setSearchTerm(e.target.value)
  }
  className="border p-3 rounded w-full mb-4"
/>
          <button
  onClick={callNextPatient}
  className="bg-green-600 text-white px-4 py-2 rounded-lg mb-4"
>
  Call Next Patient
</button>
<button
  onClick={completePatient}
  className="bg-purple-600 text-white px-4 py-2 rounded-lg mb-4 ml-3"
>
  Complete Patient
</button>

          <table className="w-full">

            <thead>
              <tr className="border-b">
                <th className="p-2">Token</th>
                <th className="p-2">Name</th>
                <th className="p-2">Doctor</th>
                <th className="p-2">Status</th>
                <th className="p-2">Wait Time</th>
                <th className="p-2">Action</th>
                <th className="p-2">QR</th>
              </tr>
            </thead>

            <tbody>

              {patients
  .filter((patient) =>
    patient.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  )
  .map((patient, index) => (
                <tr
                  key={index}
                  className="text-center border-b"
                >
                  <td className="p-2">
                    {patient.token}
                  </td>

                 <td className="p-2">
  {patient.name}

  {patient.emergency && (
    <span className="ml-2 text-red-600 font-bold">
      🔴 Emergency
    </span>
  )}
</td>

                  <td className="p-2">
                    {patient.doctor}
                  </td>

                  <td className="p-2">
                    <span
                     className={`px-3 py-1 rounded ${
  patient.status === "Waiting"
    ? "bg-yellow-200"
    : patient.status === "In Progress"
    ? "bg-green-200"
    : patient.status === "Recall"
    ? "bg-orange-300"
    : "bg-gray-300"
}`}
                    >
                      {patient.status}
                    </span>
                  </td>
                 <td className="p-2">
  {patient.status === "Waiting"
    ? `${
        (patients
          .filter((p) => p.status === "Waiting")
          .findIndex(
            (p) => p.token === patient.token
          ) + 1) * 5
      } min`
    : "-"}
</td>
                  <td className="p-2">
  <button
  onClick={() =>
    moveToRecall(patient.token)
  }
  className="bg-orange-500 text-white px-3 py-1 rounded mr-2"
>
  Recall
</button>
  <button
    onClick={() =>
      deletePatient(patient.token)
    }
    className="bg-red-600 text-white px-3 py-1 rounded"
  >
    Delete
  </button>
</td>
<td className="p-2">

  <QRCodeCanvas
    value={`http://192.168.x.x:5173/token/${patient.token}`}
    size={70}
  />

</td>
                </tr>
              ))}

            </tbody>

          </table>
          <div className="mt-8">

  <h2 className="text-2xl font-bold mb-4">
    Completed Patients History
  </h2>

  <div className="bg-gray-100 p-4 rounded-lg">

    {
      patients
        .filter(
          p => p.status === "Completed"
        )
        .map((patient) => (

          <div
            key={patient.token}
            className="border-b p-2"
          >
            {patient.token} - {patient.name}
          </div>

        ))
    }

  </div>

</div>

        </div>

      </div>
    </div>
  );
}

export default Receptionist;
