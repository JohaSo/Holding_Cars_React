import { useState } from "react";
import { Container, Row, Col, Form, Button, Spinner } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import { apiFetch } from "../services/api";

function Registro() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nombre: "",
    rut: "",
    email: "",
    telefono: "",
    direccion: "",
    tipoCliente: "EMPRESA",
    contactoCliente: "",
    password: "",
    confirmarPassword: "",
  });
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");
  const [cargando, setCargando] = useState(false);

  const manejarCambio = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const manejarRegistro = async (e) => {
    e.preventDefault();
    setError("");
    setExito("");

    if (
      !formData.nombre.trim() ||
      !formData.rut.trim() ||
      !formData.email.trim() ||
      !formData.telefono.trim() ||
      !formData.direccion.trim() ||
      !formData.contactoCliente.trim() ||
      !formData.password.trim()
    ) {
      setError("Por favor, completa todos los campos obligatorios (*).");
      return;
    }
    if (!formData.email.includes("@") || !formData.email.includes(".")) {
      setError("Por favor, ingresa un correo electrónico válido.");
      return;
    }
    if (formData.password.length < 4) {
      setError("La contraseña debe tener al menos 4 caracteres.");
      return;
    }
    if (formData.password !== formData.confirmarPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    try {
      setCargando(true);
      await apiFetch("/clientes", {
        method: "POST",
        body: JSON.stringify({
          nombre: formData.nombre.trim(),
          rut: formData.rut.trim(),
          email: formData.email.trim(),
          telefono: formData.telefono.trim(),
          direccion: formData.direccion.trim(),
          tipoCliente: formData.tipoCliente,
          contactoCliente: formData.contactoCliente.trim(),
          password: formData.password,
        }),
      });

      setExito(
        "¡Cuenta creada exitosamente! Redirigiendo al inicio de sesión...",
      );
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setError(
        err.message ||
          "No se pudo completar el registro. Verifica si el RUT o correo ya existen.",
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <div
      style={{
        background: "linear-gradient(180deg, #eaf3f2 0%, #f4f8f8 100%)",
        minHeight: "calc(100vh - 65px)",
        padding: "48px 16px",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container style={{ maxWidth: "960px" }}>
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e6eded",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(15, 23, 42, 0.05)",
          }}
        >
          <Row className="g-0">
            {/* Panel lateral izquierdo */}
            <Col
              lg={5}
              className="d-none d-lg-flex flex-column justify-content-between"
              style={{
                background: "linear-gradient(160deg, #2f7a78 0%, #36827f 100%)",
                color: "#ffffff",
                padding: "40px 34px",
              }}
            >
              <div>
                <div
                  className="mb-3"
                  style={{
                    fontSize: "1rem",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    opacity: 0.92,
                  }}
                >
                  HOLDING CARS
                </div>
                <h3
                  className="fw-bold mb-3"
                  style={{ fontSize: "1.65rem", lineHeight: 1.25 }}
                >
                  Digitaliza la gestión de tu flota empresarial
                </h3>
                <p
                  style={{ fontSize: "0.94rem", lineHeight: 1.6, opacity: 0.9 }}
                >
                  Crea tu cuenta de cliente para solicitar traslados, revisar
                  actas digitales de retiro/entrega y monitorear servicios en
                  tiempo real.
                </p>
              </div>

              <div
                className="d-flex flex-column gap-2"
                style={{ fontSize: "0.88rem" }}
              >
                <div className="d-flex align-items-center gap-2">
                  <span>✓</span>
                  <span>Registro inmediato con acceso a portal cliente</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span>✓</span>
                  <span>Trazabilidad de kilometraje y combustible</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span>✓</span>
                  <span>Respaldo digital de cada movimiento</span>
                </div>
              </div>
            </Col>

            {/* Columna derecha: Formulario */}
            <Col lg={7} style={{ padding: "36px 28px" }}>
              <div style={{ maxWidth: "460px", margin: "0 auto" }}>
                <div className="text-center text-lg-start mb-4">
                  <span
                    className="d-inline-block mb-2"
                    style={{
                      backgroundColor: "#edf6f5",
                      color: "#2f7a78",
                      border: "1px solid #cde0de",
                      borderRadius: "999px",
                      padding: "4px 12px",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                    }}
                  >
                    Acta de Nuevo Cliente
                  </span>
                  <h2
                    className="fw-bold mb-1"
                    style={{
                      color: "#1c2424",
                      fontSize: "1.65rem",
                      letterSpacing: "-0.015em",
                    }}
                  >
                    Crear Cuenta
                  </h2>
                  <p
                    style={{
                      color: "#4a5568",
                      fontSize: "0.92rem",
                      marginBottom: 0,
                    }}
                  >
                    Completa tus datos para comenzar a operar con Holding Cars
                  </p>
                </div>

                <Form onSubmit={manejarRegistro} noValidate>
                  <Row className="g-2 mb-3">
                    <Col sm={7}>
                      <Form.Label
                        style={{
                          color: "#1c2424",
                          fontWeight: 600,
                          fontSize: "0.9rem",
                        }}
                      >
                        Nombre o Razón Social *
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="nombre"
                        placeholder="Ej: Transportes Pacífico SpA"
                        value={formData.nombre}
                        onChange={manejarCambio}
                        disabled={cargando}
                        style={{
                          borderRadius: "10px",
                          borderColor: "#cbd5e1",
                          padding: "10px 14px",
                        }}
                      />
                    </Col>
                    <Col sm={5}>
                      <Form.Label
                        style={{
                          color: "#1c2424",
                          fontWeight: 600,
                          fontSize: "0.9rem",
                        }}
                      >
                        RUT *
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="rut"
                        placeholder="76.123.456-7"
                        value={formData.rut}
                        onChange={manejarCambio}
                        disabled={cargando}
                        style={{
                          borderRadius: "10px",
                          borderColor: "#cbd5e1",
                          padding: "10px 14px",
                        }}
                      />
                    </Col>
                  </Row>

                  <Row className="g-2 mb-3">
                    <Col sm={6}>
                      <Form.Label
                        style={{
                          color: "#1c2424",
                          fontWeight: 600,
                          fontSize: "0.9rem",
                        }}
                      >
                        Tipo de Cliente *
                      </Form.Label>
                      <Form.Select
                        name="tipoCliente"
                        value={formData.tipoCliente}
                        onChange={manejarCambio}
                        disabled={cargando}
                        style={{
                          borderRadius: "10px",
                          borderColor: "#cbd5e1",
                          padding: "10px 14px",
                        }}
                      >
                        <option value="EMPRESA">EMPRESA</option>
                        <option value="PERSONA NATURAL">PERSONA NATURAL</option>
                      </Form.Select>
                    </Col>
                    <Col sm={6}>
                      <Form.Label
                        style={{
                          color: "#1c2424",
                          fontWeight: 600,
                          fontSize: "0.9rem",
                        }}
                      >
                        Persona de Contacto *
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="contactoCliente"
                        placeholder="Ej: María González"
                        value={formData.contactoCliente}
                        onChange={manejarCambio}
                        disabled={cargando}
                        style={{
                          borderRadius: "10px",
                          borderColor: "#cbd5e1",
                          padding: "10px 14px",
                        }}
                      />
                    </Col>
                  </Row>

                  <Row className="g-2 mb-3">
                    <Col sm={6}>
                      <Form.Label
                        style={{
                          color: "#1c2424",
                          fontWeight: 600,
                          fontSize: "0.9rem",
                        }}
                      >
                        Correo electrónico *
                      </Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="contacto@empresa.cl"
                        value={formData.email}
                        onChange={manejarCambio}
                        disabled={cargando}
                        style={{
                          borderRadius: "10px",
                          borderColor: "#cbd5e1",
                          padding: "10px 14px",
                        }}
                      />
                    </Col>
                    <Col sm={6}>
                      <Form.Label
                        style={{
                          color: "#1c2424",
                          fontWeight: 600,
                          fontSize: "0.9rem",
                        }}
                      >
                        Teléfono *
                      </Form.Label>
                      <Form.Control
                        type="tel"
                        name="telefono"
                        placeholder="+56 9 1234 5678"
                        value={formData.telefono}
                        onChange={manejarCambio}
                        disabled={cargando}
                        style={{
                          borderRadius: "10px",
                          borderColor: "#cbd5e1",
                          padding: "10px 14px",
                        }}
                      />
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label
                      style={{
                        color: "#1c2424",
                        fontWeight: 600,
                        fontSize: "0.9rem",
                      }}
                    >
                      Dirección Comercial *
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="direccion"
                      placeholder="Av. Providencia 1234, Santiago"
                      value={formData.direccion}
                      onChange={manejarCambio}
                      disabled={cargando}
                      style={{
                        borderRadius: "10px",
                        borderColor: "#cbd5e1",
                        padding: "10px 14px",
                      }}
                    />
                  </Form.Group>

                  <Row className="g-2 mb-3">
                    <Col sm={6}>
                      <Form.Label
                        style={{
                          color: "#1c2424",
                          fontWeight: 600,
                          fontSize: "0.9rem",
                        }}
                      >
                        Contraseña *
                      </Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        placeholder="Mínimo 4 caracteres"
                        value={formData.password}
                        onChange={manejarCambio}
                        disabled={cargando}
                        style={{
                          borderRadius: "10px",
                          borderColor: "#cbd5e1",
                          padding: "10px 14px",
                        }}
                      />
                    </Col>
                    <Col sm={6}>
                      <Form.Label
                        style={{
                          color: "#1c2424",
                          fontWeight: 600,
                          fontSize: "0.9rem",
                        }}
                      >
                        Confirmar *
                      </Form.Label>
                      <Form.Control
                        type="password"
                        name="confirmarPassword"
                        placeholder="Repite contraseña"
                        value={formData.confirmarPassword}
                        onChange={manejarCambio}
                        disabled={cargando}
                        style={{
                          borderRadius: "10px",
                          borderColor: "#cbd5e1",
                          padding: "10px 14px",
                        }}
                      />
                    </Col>
                  </Row>

                  {error && (
                    <div
                      className="mb-3"
                      style={{
                        backgroundColor: "#fef2f2",
                        border: "1px solid #fecaca",
                        color: "#dc2626",
                        borderRadius: "10px",
                        padding: "10px 14px",
                        fontSize: "0.86rem",
                        fontWeight: 500,
                      }}
                    >
                      {error}
                    </div>
                  )}

                  {exito && (
                    <div
                      className="mb-3"
                      style={{
                        backgroundColor: "#f0fdf4",
                        border: "1px solid #bbf7d0",
                        color: "#15803d",
                        borderRadius: "10px",
                        padding: "10px 14px",
                        fontSize: "0.86rem",
                        fontWeight: 500,
                      }}
                    >
                      {exito}
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={cargando}
                    className="w-100 text-white fw-semibold mt-1"
                    style={{
                      backgroundColor: "#36827f",
                      borderColor: "#36827f",
                      borderRadius: "10px",
                      padding: "12px 20px",
                      fontSize: "0.95rem",
                    }}
                  >
                    {cargando ? (
                      <>
                        <Spinner
                          animation="border"
                          size="sm"
                          className="me-2"
                        />
                        Registrando...
                      </>
                    ) : (
                      "Crear Cuenta"
                    )}
                  </Button>
                </Form>

                <div
                  className="text-center text-lg-start mt-4"
                  style={{ fontSize: "0.88rem", color: "#4a5568" }}
                >
                  ¿Ya tienes una cuenta?{" "}
                  <Link
                    to="/login"
                    style={{
                      color: "#2f7a78",
                      fontWeight: 700,
                      textDecoration: "none",
                    }}
                  >
                    Inicia sesión aquí
                  </Link>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </div>
  );
}

export default Registro;