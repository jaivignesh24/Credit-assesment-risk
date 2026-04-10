import axios from "axios";
import config from "../config";

export const predictRisk = async (data) => {
  const response = await axios.post(
    `${config.API_URL}/predict`,
    data
  );

  return response.data;
};