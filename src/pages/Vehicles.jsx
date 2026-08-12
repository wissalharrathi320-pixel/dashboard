import { useEffect, useState } from "react";
import { fetchVehicles } from "../api/apiHelpers";

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVehicles()
      .then((data) => setVehicles(data?.data || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Liste des Véhicules</h1>
      {loading ? (
        <p>Chargement des véhicules...</p>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b text-xs uppercase text-gray-500">
              <tr>
                <th className="p-4">Matricule / Nom</th>
                <th className="p-4">Modèle</th>
                <th className="p-4">Marque</th>
                <th className="p-4">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm text-gray-700">
              {vehicles.map((v, i) => (
                <tr key={v.name || i} className="hover:bg-gray-50">
                  <td className="p-4 font-semibold text-blue-600">{v.name}</td>
                  <td className="p-4">{v.model || "N/A"}</td>
                  <td className="p-4">{v.make || "N/A"}</td>
                  <td className="p-4">
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                      {v.status || "Actif"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}