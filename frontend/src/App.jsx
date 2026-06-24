import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Receptionist from "./pages/Receptionist";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientScreen from "./pages/PatientScreen";
import TokenPage from "./pages/TokenPage";

function App() {
  const [page, setPage] = useState("reception");
  const [patients, setPatients] = useState([]);

  const MainApp = () => (
    <div>

      <div className="bg-slate-800 p-4 flex gap-4">

        <button
          onClick={() => setPage("reception")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Receptionist
        </button>

        <button
          onClick={() => setPage("doctor")}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Doctor
        </button>

        <button
          onClick={() => setPage("patient")}
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          Patient Screen
        </button>

      </div>

      {page === "reception" && (
        <Receptionist
          patients={patients}
          setPatients={setPatients}
        />
      )}

      {page === "doctor" && (
        <DoctorDashboard
          patients={patients}
        />
      )}

      {page === "patient" && (
        <PatientScreen
          patients={patients}
        />
      )}

    </div>
  );

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<MainApp />}
        />

        <Route
          path="/token/:token"
          element={
            <TokenPage
              patients={patients}
            />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;