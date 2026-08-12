import { useEffect, useState } from "react";
import { fetchVehicleTrips, fetchGpsPositions } from "../api/apiHelpers";
import GpsMap from "../components/GpsMap";

export default function Trips() {
  const [trips, setTrips] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    fetchVehicleTrips().then((data) => setTrips(data?.data || []));
  }, []);

  const handleSelectTrip = async (tripName) => {
    setSelectedTrip(tripName);
    const gpsData = await fetchGpsPositions(tripName);
    setPositions(gpsData);
  };

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Liste des Trajets */}
      <div className="bg-white p-4 rounded-xl border shadow-sm col-span-1">
        <h2 className="text-lg font-bold mb-4 text-gray-800">Trajets Récents</h2>
        <div className="space-y-3 max-h-[600px] overflow-y-auto">
          {trips.map((trip) => (
            <div
              key={trip.name}
              onClick={() => handleSelectTrip(trip.name)}
              className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                selectedTrip === trip.name
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:bg-gray-50"
              }`}
            >
              <div className="font-semibold text-gray-800">{trip.name}</div>
              <div className="text-xs text-gray-500">Véhicule: {trip.vehicle}</div>
              <div className="text-xs text-gray-400 mt-1">Chauffeur: {trip.driver || "Non assigné"}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Carte GPS */}
      <div className="bg-white p-4 rounded-xl border shadow-sm lg:col-span-2">
        <h2 className="text-lg font-bold mb-4 text-gray-800">
          {selectedTrip ? `Parcours du Trajet: ${selectedTrip}` : "Sélectionnez un trajet pour voir le parcours GPS"}
        </h2>
        <GpsMap positions={positions} />
      </div>
    </div>
  );
}