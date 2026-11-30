import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import MiNavbar from "./components/Navbar";
import RutaProtegida from "./components/RutaProtegida";
import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";
import Ofertas from "./pages/Ofertas";
import Nosotros from "./pages/Nosotros";
import Contacto from "./pages/Contacto";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import PanelCliente from "./pages/PanelCliente";
import PanelChofer from "./pages/PanelChofer";
import PanelAdmin from "./pages/PanelAdmin";

function App() {
  return (
    <Router>
      <MiNavbar />
      <Routes>
        {/* Rutas públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/ofertas" element={<Ofertas />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        {/* Rutas protegidas por rol */}
        <Route
          path="/panel-cliente"
          element={
            <RutaProtegida
              rolesPermitidos={["CLIENTE", "GERENTE", "ADMINISTRATIVO"]}
            >
              <PanelCliente />
            </RutaProtegida>
          }
        />
        <Route
          path="/panel-chofer"
          element={
            <RutaProtegida
              rolesPermitidos={["CHOFER", "GERENTE", "ADMINISTRATIVO"]}
            >
              <PanelChofer />
            </RutaProtegida>
          }
        />
        <Route
          path="/panel-admin"
          element={
            <RutaProtegida rolesPermitidos={["GERENTE", "ADMINISTRATIVO"]}>
              <PanelAdmin />
            </RutaProtegida>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
