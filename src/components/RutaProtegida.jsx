import { Navigate } from "react-router-dom";
import { obtenerSesion } from "../services/api";

function RutaProtegida({ rolesPermitidos, children }) {
  const sesion = obtenerSesion();

  // Si no hay sesion activa, redirige al login
  if (!sesion || !sesion.token) {
    return <Navigate to="/login" replace />;
  }

  const rolActual = (sesion.rol || "").toUpperCase();

  // lo envia a su ventana corespodiente si no tiene permisos para la ruta
  if (rolesPermitidos && !rolesPermitidos.includes(rolActual)) {
    if (rolActual === "GERENTE" || rolActual === "ADMINISTRATIVO") {
      return <Navigate to="/panel-admin" replace />;
    }
    if (rolActual === "CHOFER") {
      return <Navigate to="/panel-chofer" replace />;
    }
    return <Navigate to="/panel-cliente" replace />;
  }

  return children;
}

export default RutaProtegida;