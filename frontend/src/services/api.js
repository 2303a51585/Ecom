import axios from "axios";

const API = axios.create({
  baseURL: "https://ecom-j8a5.onrender.com/api/products",
});

export default API;