function PatientScreen({ patients }) {

  const currentPatient =
    patients.find(
      (p) => p.status === "In Progress"
    );

  const nextPatients =
    patients.filter(
      (p) => p.status === "Waiting"
    );

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center">

      <h1 className="text-5xl font-bold mb-8">
        NOW SERVING
      </h1>

      <div className="bg-blue-600 p-10 rounded-2xl shadow-xl">

        <h2 className="text-9xl font-bold animate-pulse">
          {currentPatient?.token || "--"}
        </h2>

      </div>

      <p className="text-3xl mt-6">
        {currentPatient?.doctor || "No Patient"}
      </p>

      <div className="mt-10">

        <h3 className="text-2xl mb-3">
          Next Tokens
        </h3>

        <div className="flex gap-4">

          {nextPatients.map((patient) => (

            <div
              key={patient.token}
              className="bg-gray-700 p-4 rounded-lg"
            >
              {patient.token}
            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default PatientScreen;