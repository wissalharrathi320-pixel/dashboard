import api from "./axios";

export const getVehicles = async () => {
  const response = await api.get('/api/resource/Vehicle');
  return response.data;
};

export const getVehicle = async (vehicleName) => {
  const response = await api.get(
    `/api/resource/Vehicle/${encodeURIComponent(vehicleName)}`
  );
  return response.data;
};