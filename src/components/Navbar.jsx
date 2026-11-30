import { Navbar, Nav, Container, Button, Badge } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { obtenerSesion, cerrarSesion } from "../services/api";

function MiNavbar() {
  const navigate = useNavigate();
  const sesion = obtenerSesion();
  const rol = (sesion?.rol || "").toUpperCase();

  const obtenerRutaPanel = () => {
    if (rol === "GERENTE" || rol === "ADMINISTRATIVO") return "/panel-admin";
    if (rol === "CHOFER") return "/panel-chofer";
    return "/panel-cliente";
  };

  const obtenerTextoPanel = () => {
    if (rol === "GERENTE" || rol === "ADMINISTRATIVO") return "Panel Admin";
    if (rol === "CHOFER") return "Panel Chofer";
    return "Mi Panel";
  };

  const manejarCerrarSesion = () => {
    cerrarSesion();
    navigate("/");
    window.location.reload();
  };

  rreturn (
    <Navbar bg="light" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand
          as={Link}
          to="/"
          className="d-flex align-items-center text-decoration-none"
        >
          <img
            src="/img/holding_cars_logo.jpg"
            width="40"
            height="40"
            className="d-inline-block align-top me-2"
            alt="Holding Cars Logo"
          />
          <span className="fw-bold">Holding Cars</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/catalogo">
              Catálogo
            </Nav.Link>
            <Nav.Link as={Link} to="/ofertas">
              Ofertas
            </Nav.Link>
            <Nav.Link as={Link} to="/nosotros">
              Nosotros
            </Nav.Link>
            <Nav.Link as={Link} to="/contacto">
              Contacto
            </Nav.Link>

            {sesion && (
              <Nav.Link
                as={Link}
                to={obtenerRutaPanel()}
                className="fw-bold text-success"
              >
                {obtenerTextoPanel()}
              </Nav.Link>
            )}
          </Nav>

          <Nav className="align-items-center gap-2">
            {sesion ? (
              <>
                <span className="small text-muted me-2">
                  Hola, <strong>{sesion.nombre}</strong>{" "}
                  <Badge bg="secondary">{rol}</Badge>
                </span>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={manejarCerrarSesion}
                >
                  Cerrar Sesión
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outline-primary"
                  className="me-2"
                  as={Link}
                  to="/login"
                >
                  Iniciar Sesión
                </Button>
                <Button variant="primary" as={Link} to="/registro">
                  Crear Cuenta
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default MiNavbar;
