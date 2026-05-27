import axios from "axios";

const API = "http://localhost:8080";

export const moveInvoiceStage = async (data) => {
  return axios.post(`${API}/invoice/move`, data);
};

export const getInvoices = async () => {
  return axios.get(`${API}/invoices`);
};

export const getInvoiceById = async (id) => {
  return axios.get(`${API}/invoice/${id}`);
};