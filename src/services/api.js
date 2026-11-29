const API_BASE_URL = "http://localhost:9090/api";

// datos guardados enlocalStorage
export function obtenerSesion() {
  const token = localStorage.getItem("token");
  const rol = localStorage.getItem("rol");
  const nombre = localStorage.getItem("nombre");
  const id = localStorage.getItem("userId");
  return token ? { token, rol, nombre, id } : null;
}

// Guardar sesión al hacer login exitoso
export function guardarSesion({ token, rol, nombre, id }) {
  localStorage.setItem("token", token);
  localStorage.setItem("rol", rol);
  localStorage.setItem("nombre", nombre);
  localStorage.setItem("userId", id);
}

// Cerrar sesión y limpiar almacenamiento
export function cerrarSesion() {
  localStorage.removeItem("token");
  localStorage.removeItem("rol");
  localStorage.removeItem("nombre");
  localStorage.removeItem("userId");
}

// Función genérica para llamadas HTTP con soporte automático para JWT
export async function apiFetch(endpoint, options = {}) {
  const sesion = obtenerSesion();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (sesion?.token) {
    headers["Authorization"] = `Bearer ${sesion.token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 204) {
    return [];
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || data.message || `Error HTTP ${response.status}`);
  }

  return data;
}