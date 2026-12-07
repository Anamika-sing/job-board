export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Backend ko call karne ka helper. Token apne aap lag jaata hai.
export async function api(path, { method = "GET", body, formData } = {}) {
  const token = localStorage.getItem("token");
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;

  let payload;
  if (formData) {
    payload = formData; // browser khud Content-Type set karta hai
  } else if (body) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }

  const res = await fetch(`${API_URL}/api${path}`, {
    method,
    headers,
    body: payload,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    // response me body nahi tha
  }

  // Token expire ho gaya ya galat hai -> logout karke login par bhejo
  if (res.status === 401 && token) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  }

  if (!res.ok) {
    throw new Error(data?.message || "Something went wrong");
  }
  return data;
}
