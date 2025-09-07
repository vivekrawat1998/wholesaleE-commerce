import axios from "axios";
import base_url from "../Baseurl";

// CREATE
export const createkurti = async (data) => {
  const response = await axios.post(`${base_url}/kurti`, data);
  return response.data;
};

// GET ALL KURTIS
export const getAllkurtis = async () => {
  const response = await axios.get(`${base_url}/kurti`);
  return response.data.products;
};

// GET SINGLE KURTI
export const getkurtiById = async (id) => {
  const response = await axios.get(`${base_url}/kurti/${id}`);
  return response.data;
};

// UPDATE
export const updatekurti = async ({ id, data }) => {
  const response = await axios.put(`${base_url}/kurti/${id}`, data);
  return response.data;
};

// DELETE
export const deletekurti = async (id) => {
  const response = await axios.delete(`${base_url}/kurti/${id}`);
  return response.data;
};

// GET BESTSELLER KURTIS BY CATEGORY (FIXED ENDPOINT)
export const getBestSellerKurtis = async (categoryId) => {
  const response = await axios.get(`${base_url}/kurti/${categoryId}/bestsellers`);
  console.log("BestSellerKurtis Response:", response.data); // Debug log
  return response.data; // returns object with products array
};

const kurtiService = {
  createkurti,
  getAllkurtis,
  getkurtiById,
  updatekurti,
  deletekurti,
  getBestSellerKurtis,
};

export default kurtiService;
