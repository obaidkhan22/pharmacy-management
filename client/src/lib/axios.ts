import axios, { type AxiosInstance } from "axios"
const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.SERVER_URL ?? "http://localhost:3000/api",
  timeout: 10_000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
})

export default axiosInstance
