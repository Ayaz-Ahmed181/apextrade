import axios from "axios";
import { useEffect, useState } from "react";

export const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:3002",
  withCredentials: true,
  timeout: 15000,
});

export const FRONTEND_URL =
  process.env.REACT_APP_FRONTEND_URL || "http://localhost:3000";

export function login() {
  window.location.replace(
    process.env.REACT_APP_LOGIN_URL || `${FRONTEND_URL}/login`
  );
}

api.interceptors.response.use(response => response, error => {
  if (error.response?.status === 401) login();
  return Promise.reject(error);
});

export function useResource(path) {
  const [result, setResult] = useState({ data: [], loading: true });
  useEffect(() => {
    let active = true;
    const load = () => {
      api.get(path).then(({ data }) => {
        if (active) setResult({ data });
      }).catch(() => {
        if (active) setResult({ data: [], error: true });
      });
    };
    load();
    if (path === "/allOrders" || path === "/allHoldings" || path === "/funds") {
      window.addEventListener("orderSaved", load);
    }
    return () => {
      active = false;
      window.removeEventListener("orderSaved", load);
    };
  }, [path]);
  return result;
}
