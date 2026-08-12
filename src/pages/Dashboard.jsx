import { useEffect, useState } from "react";
import { fetchVehicles, fetchVehicleTrips, fetchGpsPositions, fetchVehicleExpenses } from "../api/apiHelpers";
import GpsMap from "../components/GpsMap";

const Dashboard = () => {
  const [vehicles, setVehicles] = useState([]);
  const [trips, setTrips] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState("");
  const [gpsData, setGpsData] = useState([]);
  const [expenses, setExpenses] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const vData = await fetchVehicles();
        const tData = await fetchVehicleTrips();
        setVehicles(vData.data || []);
        setTrips(tData.data || []);

        const expData = await fetchVehicleExpenses({
          fromDate: "2026-01-01",
          toDate: "2026-12-31",
        });
        setExpenses(expData.message);
      } catch (err) {
        console.error("Erreur de chargement:", err);
      }
    }
    loadData();
  }, []);

  const handleTripSelect = async (e) => {
    const tripName = e.target.value;
    setSelectedTrip(tripName);
    if (tripName) {
      const positions = await fetchGpsPositions(tripName);
      setGpsData(positions);
    } else {
      setGpsData([]);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Gestion de Flotte & Transport</h1>
      
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500">Total Véhicules</p>
          <p className="text-2xl font-bold text-blue-600">{vehicles.length}</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500">Trajets Enregistrés</p>
          <p className="text-2xl font-bold text-green-600">{trips.length}</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500">Dépenses Globales</p>
          <p className="text-2xl font-bold text-purple-600">
            {expenses ? `${expenses.result?.length || 0} Entrées` : "Chargement..."}
          </p>
        </div>
      </div>

      {/* Suivi GPS sur Carte */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Suivi GPS du Parcours</h2>
          <select 
            onChange={handleTripSelect} 
            value={selectedTrip}
            className="p-2 border rounded-md border-gray-300"
          >
            <option value="">Sélectionner un trajet...</option>
            {trips.map((t) => (
              <option key={t.name} value={t.name}>
                {t.name} - {t.vehicle}
              </option>
            ))}
          </select>
        </div>
        <GpsMap positions={gpsData} />
      </div>
    </div>
  );
};

export default Dashboard;