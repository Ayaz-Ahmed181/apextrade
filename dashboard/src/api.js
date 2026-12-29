import axios from "axios";
import { useEffect, useState } from "react";

// Shared Axios client configured to send httpOnly session cookies with every request.
export const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:3002",
  withCredentials: true,
  timeout: 15000,
});

export const FRONTEND_URL =
  process.env.REACT_APP_FRONTEND_URL || "http://localhost:3000";

// Redirects unauthenticated or logged-out users to the frontend login page.
export function login() {
  window.location.replace(
    process.env.REACT_APP_LOGIN_URL || `${FRONTEND_URL}/login`
  );
}

// Intercept 401 responses globally so expired sessions redirect to login automatically.
api.interceptors.response.use(response => response, error => {
  if (error.response?.status === 401) login();
  return Promise.reject(error);
});

/**
 * Fetches a protected backend resource and keeps orders, holdings, and funds
 * in sync whenever an "orderSaved" custom event is dispatched.
 */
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
