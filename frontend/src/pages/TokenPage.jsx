import { useParams } from "react-router-dom";

function TokenPage({ patients }) {
  const { token } = useParams();

  const patient = patients.find(
    (p) => p.token === token
  );

  if (!patient) {
    return (
      <div className="p-10">
        Patient Not Found
      </div>
    );
  }

  const waitingPatients = patients.filter(
    (p) => p.status === "Waiting"
  );

  const queuePosition =
    waitingPatients.findIndex(
      (p) => p.token === token
    ) + 1;

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <h1 className="text-4xl font-bold mb-6">
        Patient Tracking
      </h1>

      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md">

        <h2 className="text-2xl font-bold mb-4">
          Live Queue Status
        </h2>

        <p className="mb-2">
          <b>Token:</b> {patient.token}
        </p>

        <p className="mb-2">
          <b>Name:</b> {patient.name}
        </p>

        <p className="mb-2">
          <b>Doctor:</b> {patient.doctor}
        </p>

        <p className="mb-2">
          <b>Status:</b> {patient.status}
        </p>

        <p className="mb-2">
          <b>Queue Position:</b> {queuePosition}
        </p>

        <p className="text-xl font-bold text-green-600">
          Estimated Wait:{" "}
          {queuePosition > 0
            ? queuePosition * 5
            : 0} min
        </p>

      </div>

    </div>
  );
}

export default TokenPage;