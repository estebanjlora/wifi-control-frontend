const API_URL = "http://localhost:3000";

export async function login({ username, password }) {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    return {
      success: false,
      message: data?.error || "Login failed",
    };
  }

  return {
  success: true,
  token: data.token,
  user: { username }
};

}

export async function createAccess({ profile, duration_minutes }) {
  const token = localStorage.getItem("token");

  const response = await fetch(`http://localhost:3000/acceso`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ profile, duration_minutes }),
  });

  const data = await response.json();

  if (!response.ok) {
    return { success: false, message: data?.error || "Error creando acceso" };
  }

  return { success: true, id: data.id };
}

export async function getQr(id) {
  const token = localStorage.getItem("token");

  const response = await fetch(`http://localhost:3000/qr/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    return { success: false, message: data?.error || "Error obteniendo QR" };
  }

  return { success: true, qr: data.qr };
}

export async function getAccesses() {
  const token = localStorage.getItem("token");

  const response = await fetch("http://localhost:3000/accesos", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    return { success: false, message: data?.error || "Error cargando accesos" };
  }

  return { success: true, accesses: data };
}

export async function getLogs() {
  const token = localStorage.getItem("token");

  const response = await fetch("http://localhost:3000/logs", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    return { success: false, message: data?.error || "Error cargando logs" };
  }

  return { success: true, logs: data };
}