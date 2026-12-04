import axios from "axios";

const API_KEY =
  process.env.REACT_APP_OPENWEATHER_API_KEY ||
  "ea339e2761cb9596889a8eb17153307a";

const BASE_URL = "https://api.openweathermap.org/data/2.5";
const GEO_URL = "https://api.openweathermap.org/geo/1.0";

export const getCurrentWeather = async (city) => {
  const response = await axios.get(
    `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
  );

  return response.data;
};

export const getForecast = async (city) => {
  const response = await axios.get(
    `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
  );

  return response.data;
};

export const getAirQuality = async (lat, lon) => {
  const response = await axios.get(
    `${BASE_URL}/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
  );

  return response.data;
};

export const getCoordinates = async (city) => {
  const response = await axios.get(
    `${GEO_URL}/direct?q=${city}&limit=1&appid=${API_KEY}`
  );

  return response.data[0];
};