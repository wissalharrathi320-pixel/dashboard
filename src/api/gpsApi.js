import api from "./axios";

export const getGpsPositions = async (vehicleTrip) => {
  try {
    const response = await api.get(
      `/api/resource/Vehicle%20Trip/${encodeURIComponent(vehicleTrip)}`
    );
    const trip = response.data.data;
    return trip.main_location_update || [];
  } catch (error) {
    console.error(`Erreur lors de la récupération des positions GPS du trajet ${vehicleTrip}:`, error);
    throw error;
  }
};