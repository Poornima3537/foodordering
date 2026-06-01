import axios from "axios";

const API = axios.create({
  baseURL: "https://foodordering-we0f.onrender.com/api",
});

export default API;