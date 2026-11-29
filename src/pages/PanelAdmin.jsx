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

function PanelAdmin() {
  const sesion = obtenerSesion();
  const [seccionActiva, setSeccionActiva] = useState("vehiculos");

  // Estados de datos desde microservicios
  const [vehiculos, setVehiculos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [choferes, setChoferes] = useState([]);
  const [empleados, setEmpleados] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState({ tipo: "", texto: "" });

  // Formulario de creación de vehículo (alineado con Vehiculo.java)
  const [nuevoVehiculo, setNuevoVehiculo] = useState({
    patente: "",
    marca: "",
    modelo: "",
    kilometraje: 0,
    combustible: 8,
    idflota: 1,
    estado: "disponible",
  });

  const cargarTodo = async () => {
    try {
      setCargando(true);
      const [resVehiculos, resClientes, resChoferes, resEmpleados] = await Promise.allSettled([
        apiFetch("/vehiculos"),
        apiFetch("/clientes"),
        apiFetch("/choferes"),
        apiFetch("/empleados"),
      ]);

      if (resVehiculos.status === "fulfilled") {
        setVehiculos(Array.isArray(resVehiculos.value) ? resVehiculos.value : []);
      }
      if (resClientes.status === "fulfilled") {
        setClientes(Array.isArray(resClientes.value) ? resClientes.value : []);
      }
      if (resChoferes.status === "fulfilled") {
        setChoferes(Array.isArray(resChoferes.value) ? resChoferes.value : []);
      }
      if (resEmpleados.status === "fulfilled") {
        setEmpleados(Array.isArray(resEmpleados.value) ? resEmpleados.value : []);
      }
    } catch (err) {
      setMensaje({ tipo: "danger", texto: err.message || "Error al cargar datos del sistema." });
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarTodo();
  }, []);

  const crearVehiculo = async (e) => {
    e.preventDefault();
    setMensaje({ tipo: "", texto: "" });

    try {
      await apiFetch("/vehiculos", {
        method: "POST",
        body: JSON.stringify({
          patente: nuevoVehiculo.patente.toUpperCase(),
          marca: nuevoVehiculo.marca,
          modelo: nuevoVehiculo.modelo,
          kilometraje: Number(nuevoVehiculo.kilometraje),
          combustible: Number(nuevoVehiculo.combustible),
          idflota: Number(nuevoVehiculo.idflota),
          estado: nuevoVehiculo.estado,
        }),
      });

      setMensaje({
        tipo: "success",
        texto: `Vehículo ${nuevoVehiculo.patente.toUpperCase()} agregado correctamente.`,
      });
      setNuevoVehiculo({
        patente: "",
        marca: "",
        modelo: "",
        kilometraje: 0,
        combustible: 8,
        idflota: 1,
        estado: "disponible",
      });
      cargarTodo();
    } catch (err) {
      setMensaje({ tipo: "danger", texto: err.message || "No se pudo registrar el vehículo." });
    }
  };

  const eliminarVehiculo = async (id) => {
    if (!id) return;
    try {
      await apiFetch(`/vehiculos/${id}`, { method: "DELETE" });
      setMensaje({ tipo: "warning", texto: "Vehículo eliminado de la flota." });
      cargarTodo();
    } catch (err) {
      setMensaje({ tipo: "danger", texto: err.message || "Error al eliminar el vehículo." });
    }
  };

  return (
    <Container fluid className="py-4 px-md-5">
      <Row className="g-4">
        {/* Menú lateral con acceso total */}
        <Col lg={3}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <Badge bg="danger" className="mb-2">
                ACCESO TOTAL: {sesion?.rol || "ADMIN"}
              </Badge>
              <h5 className="fw-bold mb-1">{sesion?.nombre || "Administrador"}</h5>
              <p className="text-muted small mb-3">
                Torre de control y administración general
              </p>

              <Nav variant="pills" className="flex-column gap-2">
                <Nav.Item>
                  <Nav.Link
                    active={seccionActiva === "vehiculos"}
                    onClick={() => setSeccionActiva("vehiculos")}
                    style={{ cursor: "pointer" }}
                  >
                    Vehículos ({vehiculos.length})
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link
                    active={seccionActiva === "usuarios"}
                    onClick={() => setSeccionActiva("usuarios")}
                    style={{ cursor: "pointer" }}
                  >
                    Usuarios({clientes.length + choferes.length + empleados.length})
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link
                    active={seccionActiva === "actas"}
                    onClick={() => setSeccionActiva("actas")}
                    style={{ cursor: "pointer" }}
                  >
                    Actas y Equipos Adicionales
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link
                    active={seccionActiva === "penalizaciones"}
                    onClick={() => setSeccionActiva("penalizaciones")}
                    style={{ cursor: "pointer" }}
                  >
                    Penalizaciones y Pagos
                  </Nav.Link>
                </Nav.Item>
              </Nav>
            </Card.Body>
          </Card>
        </Col>

        {/* Contenido principal */}
        <Col lg={9}>
          {mensaje.texto && (
            <Alert
              variant={mensaje.tipo || "info"}
              dismissible
              onClose={() => setMensaje({ tipo: "", texto: "" })}
            >
              {mensaje.texto}
            </Alert>
          )}

          {cargando && (
            <div className="text-center py-4">
              <Spinner animation="border" variant="danger" />
              <p className="text-muted mt-2">Sincronizando con microservicios...</p>
            </div>
          )}

          {/* CRUD DE VEHÍCULOS */}
          {!cargando && seccionActiva === "vehiculos" && (
            <Row className="g-4">
              <Col md={4}>
                <Card className="border-0 shadow-sm">
                  <Card.Header className="bg-white py-3">
                    <h5 className="mb-0 fw-bold">Registrar Vehículo</h5>
                  </Card.Header>
                  <Card.Body>
                    <Form onSubmit={crearVehiculo}>
                      <Form.Group className="mb-2">
                        <Form.Label className="small fw-semibold">Patente</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="ABCD-12"
                          value={nuevoVehiculo.patente}
                          onChange={(e) =>
                            setNuevoVehiculo({ ...nuevoVehiculo, patente: e.target.value })
                          }
                          required
                        />
                      </Form.Group>

                      <Form.Group className="mb-2">
                        <Form.Label className="small fw-semibold">Marca</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Toyota"
                          value={nuevoVehiculo.marca}
                          onChange={(e) =>
                            setNuevoVehiculo({ ...nuevoVehiculo, marca: e.target.value })
                          }
                          required
                        />
                      </Form.Group>

                      <Form.Group className="mb-2">
                        <Form.Label className="small fw-semibold">Modelo</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Hilux"
                          value={nuevoVehiculo.modelo}
                          onChange={(e) =>
                            setNuevoVehiculo({ ...nuevoVehiculo, modelo: e.target.value })
                          }
                          required
                        />
                      </Form.Group>

                      <Row className="g-2 mb-2">
                        <Col>
                          <Form.Label className="small fw-semibold">Kilometraje</Form.Label>
                          <Form.Control
                            type="number"
                            value={nuevoVehiculo.kilometraje}
                            onChange={(e) =>
                              setNuevoVehiculo({ ...nuevoVehiculo, kilometraje: e.target.value })
                            }
                            required
                          />
                        </Col>
                        <Col>
                          <Form.Label className="small fw-semibold">Combustible (1-8)</Form.Label>
                          <Form.Control
                            type="number"
                            min={1}
                            max={8}
                            value={nuevoVehiculo.combustible}
                            onChange={(e) =>
                              setNuevoVehiculo({ ...nuevoVehiculo, combustible: e.target.value })
                            }
                            required
                          />
                        </Col>
                      </Row>

                      <Form.Group className="mb-3">
                        <Form.Label className="small fw-semibold">ID Flota</Form.Label>
                        <Form.Control
                          type="number"
                          min={1}
                          value={nuevoVehiculo.idflota}
                          onChange={(e) =>
                            setNuevoVehiculo({ ...nuevoVehiculo, idflota: e.target.value })
                          }
                          required
                        />
                      </Form.Group>

                      <Button type="submit" variant="danger" className="w-100 fw-semibold">
                        + Agregar a Flota
                      </Button>
                    </Form>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={8}>
                <Card className="border-0 shadow-sm">
                  <Card.Header className="bg-white py-3 d-flex justify-content-between align-items-center">
                    <h5 className="mb-0 fw-bold">Inventario de Flota</h5>
                    <Button size="sm" variant="outline-secondary" onClick={cargarTodo}>
                      Actualizar
                    </Button>
                  </Card.Header>
                  <Card.Body>
                    {vehiculos.length === 0 ? (
                      <p className="text-muted text-center py-3 mb-0">
                        No hay vehículos registrados en la base de datos.
                      </p>
                    ) : (
                      <Table responsive hover className="align-middle mb-0">
                        <thead className="table-light">
                          <tr>
                            <th>Patente</th>
                            <th>Marca / Modelo</th>
                            <th>Combustible</th>
                            <th>Km</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                          </tr>
                        </thead>
                        <tbody>
                          {vehiculos.map((v, idx) => (
                            <tr key={v.id || v.patente || idx}>
                              <td className="fw-bold">{v.patente}</td>
                              <td>{`${v.marca || ""} ${v.modelo || ""}`.trim()}</td>
                              <td>{v.combustible}/8</td>
                              <td>{v.kilometraje} km</td>
                              <td>
                                <Badge bg="success">{v.estado || "disponible"}</Badge>
                              </td>
                              <td>
                                <Button
                                  size="sm"
                                  variant="outline-danger"
                                  onClick={() => eliminarVehiculo(v.id)}
                                >
                                  Eliminar
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    )}
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          )}

          {/* GESTIÓN DE USUARIOS */}
          {!cargando && seccionActiva === "usuarios" && (
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white py-3">
                <h5 className="mb-0 fw-bold">Directorio de Usuarios del Sistema</h5>
              </Card.Header>
              <Card.Body>
                <h6 className="fw-bold text-danger mt-2">Administrativos y Gerencia</h6>
                <Table responsive size="sm" className="mb-4">
                  <thead className="table-light">
                    <tr>
                      <th>ID</th>
                      <th>Nombre</th>
                      <th>Email</th>
                      <th>Cargo / Rol</th>
                    </tr>
                  </thead>
                  <tbody>
                    {empleados.map((emp) => (
                      <tr key={emp.id}>
                        <td>{emp.id}</td>
                        <td>{emp.nombre}</td>
                        <td>{emp.email}</td>
                        <td>
                          <Badge bg="danger">{emp.cargo}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>

                <h6 className="fw-bold text-warning">Choferes Operativos</h6>
                <Table responsive size="sm" className="mb-4">
                  <thead className="table-light">
                    <tr>
                      <th>ID</th>
                      <th>Nombre</th>
                      <th>Email</th>
                      <th>Licencia</th>
                    </tr>
                  </thead>
                  <tbody>
                    {choferes.map((ch) => (
                      <tr key={ch.id}>
                        <td>{ch.id}</td>
                        <td>{ch.nombre}</td>
                        <td>{ch.email}</td>
                        <td>
                          <Badge bg="warning" text="dark">
                            {ch.tipoLicencia || "B"}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>

                <h6 className="fw-bold text-success">Clientes / Empresas</h6>
                <Table responsive size="sm" className="mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>ID</th>
                      <th>Nombre</th>
                      <th>Email</th>
                      <th>Teléfono</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clientes.map((cli) => (
                      <tr key={cli.id}>
                        <td>{cli.id}</td>
                        <td>{cli.nombre}</td>
                        <td>{cli.email}</td>
                        <td>{cli.telefono || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          )}

          {/* ACTAS Y EQUIPOS ADICIONALES */}
          {!cargando && seccionActiva === "actas" && (
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white py-3">
                <h5 className="mb-0 fw-bold">Control de Actas Digitales y Equipos Adicionales</h5>
              </Card.Header>
              <Card.Body>
                <p className="text-muted">
                  Auditoría centralizada de actas de retiro/entrega emitidas por choferes y
                  accesorios asignados por vehículo (GPS, silla infantil, cadenas, botiquín).
                </p>
                <Table responsive hover className="align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Folio Acta</th>
                      <th>Vehículo</th>
                      <th>Tipo</th>
                      <th>Equipos Adicionales</th>
                      <th>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="fw-bold">ACT-101</td>
                      <td>ABCD-12</td>
                      <td>RETIRO</td>
                      <td>GPS + Kit Seguridad</td>
                      <td>
                        <Badge bg="success">VALIDADA</Badge>
                      </td>
                    </tr>
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          )}

          {/* PENALIZACIONES Y PAGOS */}
          {!cargando && seccionActiva === "penalizaciones" && (
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white py-3">
                <h5 className="mb-0 fw-bold">Gestión de Penalizaciones y Pagos</h5>
              </Card.Header>
              <Card.Body>
                <p className="text-muted">
                  Control de multas TAG, retrasos de entrega, daños reportados en acta y estado de
                  facturación por cliente.
                </p>
                <Table responsive hover className="align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Código</th>
                      <th>Cliente</th>
                      <th>Motivo</th>
                      <th>Monto</th>
                      <th>Estado Pago</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="fw-bold">PEN-001</td>
                      <td>Empresa Logística Sur</td>
                      <td>Entrega fuera de horario acordado</td>
                      <td>$35.000</td>
                      <td>
                        <Badge bg="warning" text="dark">
                          PENDIENTE
                        </Badge>
                      </td>
                    </tr>
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default PanelAdmin;