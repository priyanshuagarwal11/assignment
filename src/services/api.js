import axios from "axios";

const API_URL = "https://YOUR_MOCKAPI_URL/api/v1";

export const getBrands = async () => {
  try {
    const response = await axios.get(`${API_URL}/brands`);
    return response.data;
  } catch (error) {
    console.error(error);
    return [];
  }
};