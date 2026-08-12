import api from "./axios";

export const getVehicleTrips = async () => {
  const response = await api.get('/api/resource/Vehicle%20Trip?fields=["*"]');
  return response.data;
};

export const getTripsByVehicle = async (vehicle) => {
  const filters = JSON.stringify([["Vehicle Trip", "vehicle", "=", vehicle]]);
  const response = await api.get("/api/resource/Vehicle%20Trip", {
    params: { filters },
  });
  return response.data;
};