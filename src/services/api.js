import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

export const loginUser = (data) => {
  return API.post("/login", data);
};

export const registerUser = (data) => {
  return API.post("/register", data);
};

export const getProfile = (token) => {
  return API.get("/profile", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};

export default API;