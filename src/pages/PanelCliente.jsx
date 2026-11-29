import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Table, Badge, Button, Alert, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import { apiFetch, obtenerSesion } from "../services/api";

function PanelCliente() {
  const sesion = obtenerSesion();
  const [vehiculos, setVehiculos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargarVehiculos = async () => {
      try {
        setCargando(true);
        const data = await apiFetch("/vehiculos");
        setVehiculos(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || "No se pudo cargar la flota disponible.");
      } finally {
        setCargando(false);
      }
    };

    cargarVehiculos();
  }, []);

  return (
    <Container className="py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <Badge bg="success" className="mb-2">PORTAL CLIENTE / EMPRESA</Badge>
          <h2 className="fw-bold mb-1">Bienvenido, {sesion?.nombre || "Cliente"}</h2>
          <p className="text-muted mb-0">
            Consulta tu flota disponible, estado de traslados y actas digitales de entrega.
          </p>
        </div>
        <Button as={Link} to="/contacto" variant="success" className="mt-2 mt-md-0">
          + Solicitar Nuevo Traslado
        </Button>
      </div>

      {/* Tarjetas de resumen del cliente */}
      <Row className="g-3 mb-4">
        <Col md={4}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body>
              <div className="text-muted small fw-semibold">VEHÍCULOS DISPONIBLES</div>
              <div className="fs-3 fw-bold text-success mt-1">{vehiculos.length}</div>
              <div className="small text-muted">Flota activa para asignación</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body>
              <div className="text-muted small fw-semibold">ACTAS DIGITALES</div>
              <div className="fs-3 fw-bold text-primary mt-1">Al día</div>
              <div className="small text-muted">Trazabilidad de retiro y entrega</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body>
              <div className="text-muted small fw-semibold">ESTADO DE CUENTA</div>
              <div className="fs-3 fw-bold text-dark mt-1">Activo</div>
              <div className="small text-muted">Sin penalizaciones pendientes</div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Tabla de vehículos disponibles desde el microservicio */}
      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-white py-3 d-flex justify-content-between align-items-center">
          <h5 className="mb-0 fw-bold">Flota Disponible en Sistema</h5>
          <Badge bg="light" text="dark" className="border">
            Conectado a API Gateway
          </Badge>
        </Card.Header>
        <Card.Body>
          {error && <Alert variant="danger">{error}</Alert>}

          {cargando ? (
            <div className="text-center py-4">
              <Spinner animation="border" variant="success" />
              <p className="text-muted mt-2 mb-0">Cargando flota...</p>
            </div>
          ) : vehiculos.length === 0 ? (
            <p className="text-muted text-center py-3 mb-0">
              No hay vehículos registrados actualmente en el sistema.
            </p>
          ) : (
            <Table responsive hover className="align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Patente</th>
                  <th>Marca</th>
                  <th>Modelo</th>
                  <th>Año</th>
                  <th>Kilometraje</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {vehiculos.map((v, idx) => (
                  <tr key={v.id || v.patente || idx}>
                    <td className="fw-bold">{v.patente || "N/A"}</td>
                    <td>{v.marca || "-"}</td>
                    <td>{v.modelo || "-"}</td>
                    <td>{v.anio || "-"}</td>
                    <td>{v.kilometraje != null ? `${v.kilometraje} km` : "-"}</td>
                    <td>
                      <Badge bg={v.estado === "DISPONIBLE" || !v.estado ? "success" : "warning"}>
                        {v.estado || "DISPONIBLE"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}

export default PanelCliente;