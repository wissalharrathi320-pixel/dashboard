import api from "./axios";

export const getVehicleExpenses = async ({ fromDate, toDate, vehicle, employee }) => {
  const filters = { filter_based_on: "Date Range", from_date: fromDate, to_date: toDate };
  if (vehicle) filters.vehicle = vehicle;
  if (employee) filters.employee = employee;

  const response = await api.post("/api/method/frappe.desk.query_report.run", {
    report_name: "Vehicle Expenses",
    filters,
  });
  return response.data;
};

export const getVehicleProfitability = async ({ fromDate, toDate, vehicle }) => {
  const filters = { from_date: fromDate, to_date: toDate };
  if (vehicle) filters.vehicle = vehicle;

  const response = await api.post("/api/method/frappe.desk.query_report.run", {
    report_name: "Vehicle Profitability",
    filters,
  });
  return response.data;
};

export const getVehicleProfitabilityByPeriod = async ({ fromDate, toDate, vehicle }) => {
  const filters = { from_date: fromDate, to_date: toDate };
  if (vehicle) filters.vehicle = vehicle;

  const response = await api.post("/api/method/frappe.desk.query_report.run", {
    report_name: "Vehicle Profitability By Period",
    filters,
  });
  return response.data;
};

export const getVehicleProductivity = async ({ fromDate, toDate, vehicle }) => {
  const filters = {};
  if (fromDate) filters.from_date = fromDate;
  if (toDate) filters.to_date = toDate;
  if (vehicle) filters.vehicle = vehicle;

  const response = await api.post("/api/method/frappe.desk.query_report.run", {
    report_name: "Vehicle Productivity",
    filters,
  });
  return response.data;
};