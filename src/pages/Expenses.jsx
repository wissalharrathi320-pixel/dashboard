import { useState } from "react";
import { fetchVehicleExpenses, fetchVehicleProfitability } from "../api/apiHelpers";

export default function Expenses() {
  const [vehicle, setVehicle] = useState("VEH-0001");
  const [fromDate, setFromDate] = useState("2026-01-01");
  const [toDate, setToDate] = useState("2026-12-31");
  const [reportData, setReportData] = useState(null);

  const fetchExpenses = async () => {
    const res = await fetchVehicleExpenses({ fromDate, toDate, vehicle });
    setReportData(res.message);
  };

  const fetchProfitability = async () => {
    const res = await fetchVehicleProfitability({ fromDate, toDate, vehicle });
    setReportData(res.message);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Rapports & Indicateurs de Gestion</h1>

      {/* Filtres */}
      <div className="bg-white p-4 rounded-xl border mb-6 flex flex-wrap gap-4 items-end">
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Véhicule</label>
          <input
            type="text"
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            className="p-2 border rounded text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Du</label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="p-2 border rounded text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Au</label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="p-2 border rounded text-sm"
          />
        </div>
        <button
          onClick={fetchExpenses}
          className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700"
        >
          Rapport Dépenses
        </button>
        <button
          onClick={fetchProfitability}
          className="bg-green-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-green-700"
        >
          Rapport Rentabilité
        </button>
      </div>

      {/* Affichage des Données du Rapport */}
      <div className="bg-white p-6 rounded-xl border">
        <pre className="bg-gray-50 p-4 rounded text-xs overflow-x-auto text-gray-800">
          {reportData
            ? JSON.stringify(reportData, null, 2)
            : "Choisissez vos filtres et cliquez sur un rapport pour afficher les résultats."}
        </pre>
      </div>
    </div>
  );
}