import { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Nav,
  Table,
  Badge,
  Button,
  Form,
  Alert,
  Spinner,
} from "react-bootstrap";
import { apiFetch, obtenerSesion } from "../services/api";

function PanelChofer() {
  const sesion = obtenerSesion();
  const [seccionActiva, setSeccionActiva] = useState("vehiculos");
  const [vehiculos, setVehiculos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Estado para registro de Acta de Retiro / Entrega
  const [patenteActa, setPatenteActa] = useState("");
  const [tipoActa, setTipoActa] = useState("RETIRO");
  const [kilometrajeActual, setKilometrajeActual] = useState("");
  const [nivelCombustible, setNivelCombustible] = useState("3/4");
  const [observaciones, setObservaciones] = useState("");
  const [mensajeActa, setMensajeActa] = useState("");
  const [actasRegistradas, setActasRegistradas] = useState([
    {
      id: "ACT-101",
      patente: "ABCD-12",
      tipo: "RETIRO",
      km: "45.200 km",
      combustible: "Lleno",
      fecha: "Hoy, 09:30",
      estado: "FIRMADA",
    },
  ]);

  useEffect(() => {
    const cargarVehiculos = async () => {
      try {
        setCargando(true);
        const data = await apiFetch("/vehiculos");
        setVehiculos(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || "Error al obtener los vehículos asignados.");
      } finally {
        setCargando(false);
      }
    };

    cargarVehiculos();
  }, []);

  const registrarActa = (e) => {
    e.preventDefault();
    if (!patenteActa.trim() || !kilometrajeActual.trim()) {
      return;
    }

    const nuevaActa = {
      id: `ACT-${Math.floor(200 + Math.random() * 800)}`,
      patente: patenteActa.toUpperCase(),
      tipo: tipoActa,
      km: `${kilometrajeActual} km`,
      combustible: nivelCombustible,
      fecha: "Ahora",
      estado: "FIRMADA",
    };

    setActasRegistradas([nuevaActa, ...actasRegistradas]);
    setMensajeActa(
      `Acta ${nuevaActa.id} (${tipoActa}) registrada para patente ${nuevaActa.patente}.`,
    );
    setPatenteActa("");
    setKilometrajeActual("");
    setObservaciones("");
  };

  return (
    <Container fluid className="py-4 px-md-5">
      <Row className="g-4">
        {/* Menú lateral restringido solo a funciones operativas del Chofer */}
        <Col lg={3}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <Badge bg="warning" text="dark" className="mb-2">
                ROL OPERATIVO: CHOFER
              </Badge>
              <h5 className="fw-bold mb-1">{sesion?.nombre || "Chofer"}</h5>
              <p className="text-muted small mb-3">
                Acceso restringido a flota y actas en terreno
              </p>

              <Nav variant="pills" className="flex-column gap-2">
                <Nav.Item>
                  <Nav.Link
                    active={seccionActiva === "vehiculos"}
                    onClick={() => setSeccionActiva("vehiculos")}
                    style={{ cursor: "pointer" }}
                  >
                    Mis Vehículos
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link
                    active={seccionActiva === "actas"}
                    onClick={() => setSeccionActiva("actas")}
                    style={{ cursor: "pointer" }}
                  >
                    Actas de Retiro / Entrega
                  </Nav.Link>
                </Nav.Item>
              </Nav>
            </Card.Body>
          </Card>
        </Col>

        {/* Contenido principal */}
        <Col lg={9}>
          {seccionActiva === "vehiculos" && (
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white py-3 d-flex justify-content-between align-items-center">
                <h5 className="mb-0 fw-bold">Vehículos de Flota Asignados</h5>
                <Badge bg="secondary">{vehiculos.length} unidades</Badge>
              </Card.Header>
              <Card.Body>
                {error && <Alert variant="danger">{error}</Alert>}

                {cargando ? (
                  <div className="text-center py-4">
                    <Spinner animation="border" variant="warning" />
                    <p className="text-muted mt-2 mb-0">Cargando flota...</p>
                  </div>
                ) : vehiculos.length === 0 ? (
                  <p className="text-muted text-center py-3 mb-0">
                    No hay vehículos registrados en el sistema.
                  </p>
                ) : (
                  <Table responsive hover className="align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Patente</th>
                        <th>Marca / Modelo</th>
                        <th>Año</th>
                        <th>Kilometraje</th>
                        <th>Estado</th>
                        <th>Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vehiculos.map((v, idx) => (
                        <tr key={v.id || v.patente || idx}>
                          <td className="fw-bold">{v.patente || "N/A"}</td>
                          <td>
                            {`${v.marca || ""} ${v.modelo || ""}`.trim() || "-"}
                          </td>
                          <td>{v.anio || "-"}</td>
                          <td>
                            {v.kilometraje != null
                              ? `${v.kilometraje} km`
                              : "-"}
                          </td>
                          <td>
                            <Badge
                              bg={
                                v.estado === "DISPONIBLE" || !v.estado
                                  ? "success"
                                  : "secondary"
                              }
                            >
                              {v.estado || "DISPONIBLE"}
                            </Badge>
                          </td>
                          <td>
                            <Button
                              size="sm"
                              variant="outline-dark"
                              onClick={() => {
                                setPatenteActa(v.patente || "");
                                setSeccionActiva("actas");
                              }}
                            >
                              Generar Acta
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                )}
              </Card.Body>
            </Card>
          )}

          {seccionActiva === "actas" && (
            <Row className="g-4">
              <Col md={5}>
                <Card className="border-0 shadow-sm">
                  <Card.Header className="bg-white py-3">
                    <h5 className="mb-0 fw-bold">Nueva Acta Digital</h5>
                  </Card.Header>
                  <Card.Body>
                    {mensajeActa && (
                      <Alert
                        variant="success"
                        dismissible
                        onClose={() => setMensajeActa("")}
                        className="small"
                      >
                        {mensajeActa}
                      </Alert>
                    )}

                    <Form onSubmit={registrarActa}>
                      <Form.Group className="mb-3">
                        <Form.Label className="small fw-semibold">
                          Patente del Vehículo
                        </Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Ej: ABCD-12"
                          value={patenteActa}
                          onChange={(e) => setPatenteActa(e.target.value)}
                          required
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label className="small fw-semibold">
                          Tipo de Movimiento
                        </Form.Label>
                        <Form.Select
                          value={tipoActa}
                          onChange={(e) => setTipoActa(e.target.value)}
                        >
                          <option value="RETIRO">
                            Acta de Retiro (Origen)
                          </option>
                          <option value="ENTREGA">
                            Acta de Entrega (Destino)
                          </option>
                        </Form.Select>
                      </Form.Group>

                      <Row className="g-2 mb-3">
                        <Col>
                          <Form.Label className="small fw-semibold">
                            Kilometraje
                          </Form.Label>
                          <Form.Control
                            type="number"
                            placeholder="45200"
                            value={kilometrajeActual}
                            onChange={(e) =>
                              setKilometrajeActual(e.target.value)
                            }
                            required
                          />
                        </Col>
                        <Col>
                          <Form.Label className="small fw-semibold">
                            Combustible
                          </Form.Label>
                          <Form.Select
                            value={nivelCombustible}
                            onChange={(e) =>
                              setNivelCombustible(e.target.value)
                            }
                          >
                            <option value="1/4">1/4 Estanque</option>
                            <option value="1/2">1/2 Estanque</option>
                            <option value="3/4">3/4 Estanque</option>
                            <option value="Lleno">Lleno</option>
                          </Form.Select>
                        </Col>
                      </Row>

                      <Form.Group className="mb-3">
                        <Form.Label className="small fw-semibold">
                          Observaciones / Daños
                        </Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={2}
                          placeholder="Sin novedades en carrocería..."
                          value={observaciones}
                          onChange={(e) => setObservaciones(e.target.value)}
                        />
                      </Form.Group>

                      <Button
                        type="submit"
                        variant="warning"
                        className="w-100 fw-semibold"
                      >
                        Firmar y Guardar Acta
                      </Button>
                    </Form>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={7}>
                <Card className="border-0 shadow-sm">
                  <Card.Header className="bg-white py-3">
                    <h5 className="mb-0 fw-bold">Actas Emitidas en Turno</h5>
                  </Card.Header>
                  <Card.Body>
                    <Table responsive hover className="align-middle mb-0">
                      <thead className="table-light">
                        <tr>
                          <th>Folio</th>
                          <th>Patente</th>
                          <th>Tipo</th>
                          <th>Km / Comb.</th>
                          <th>Estado</th>
                        </tr>
                      </thead>
                      <tbody>
                        {actasRegistradas.map((acta) => (
                          <tr key={acta.id}>
                            <td className="fw-bold">{acta.id}</td>
                            <td>{acta.patente}</td>
                            <td>
                              <Badge
                                bg={acta.tipo === "RETIRO" ? "info" : "primary"}
                              >
                                {acta.tipo}
                              </Badge>
                            </td>
                            <td className="small">{`${acta.km} · ${acta.combustible}`}</td>
                            <td>
                              <Badge bg="success">{acta.estado}</Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default PanelChofer;
