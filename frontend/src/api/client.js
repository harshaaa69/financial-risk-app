import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

API.interceptors.request.use((config) => {
  const email = localStorage.getItem("admin_email");

  if (email) {
    config.headers["x-user-email"] = email;
  }

  return config;
});

export default API;