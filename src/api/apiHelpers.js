import api from "./axios";

export const safeGet = async (requestFn) => {
  try {
    const response = await requestFn();
    return response.data;
  } catch (error) {
    console.error("Erreur API :", error);
    throw error;
  }
};

export const fetchVehicles = () => {
  return safeGet(() => api.get('/api/resource/Vehicle?fields=["*"]'));
};

export const fetchVehicleTrips = () => {
  return safeGet(() => api.get('/api/resource/Vehicle%20Trip?fields=["*"]'));
};

export const fetchGpsPositions = async (vehicleTrip) => {
  const result = await safeGet(
    () => api.get(`/api/resource/Vehicle%20Trip/${encodeURIComponent(vehicleTrip)}`)
  );
  return result.data?.main_location_update || [];
};

export const fetchVehicleExpenses = (filters) => {
  return safeGet(() =>
    api.post('/api/method/frappe.desk.query_report.run', {
      report_name: 'Vehicle Expenses',
      filters,
    })
  );
};

export const fetchVehicleProfitability = (filters) => {
  return safeGet(() =>
    api.post('/api/method/frappe.desk.query_report.run', {
      report_name: 'Vehicle Profitability',
      filters,
    })
  );
};
