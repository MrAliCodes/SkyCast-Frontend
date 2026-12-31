
import axios from "axios";

// Backend API connection
const API = axios.create({
  baseURL: "https://localhost:7279"
});

// City search API
export const searchCities = async (city) => {

  const response = await API.get("/api/weather/search", {
    params: {
      city: city
    }
  });

  return response.data;
};

// Get weather API
export const getWeather = async (location) => {

  const response = await API.get("/api/weather", {
    params: {
      latitude: location.latitude,
      longitude: location.longitude,
      city: location.name,
      country: location.country
    }
  });

  return response.data;
};
