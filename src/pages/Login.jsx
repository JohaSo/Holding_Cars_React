import { useState } from "react";
import { Container, Row, Col, Form, Button, Spinner } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import { apiFetch, guardarSesion } from "../services/api";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const redirigirPorRol = (rol) => {
    const rolNormalizado = (rol || "").toUpperCase();
    if (rolNormalizado === "GERENTE" || rolNormalizado === "ADMINISTRATIVO") {
      navigate("/panel-admin");
    } else if (rolNormalizado === "CHOFER") {
      navigate("/panel-chofer");
    } else {
      navigate("/panel-cliente");
    }
    window.location.reload();
  };

  const manejarLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Por favor, completa todos los campos.");
      return;
    }
    if (!email.includes("@")) {
      setError("Por favor, ingresa un correo válido (debe contener @).");
      return;
    }

    try {
      setCargando(true);
      const data = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      guardarSesion(data);
      redirigirPorRol(data.rol);
    } catch (err) {
      setError(
        err.message ||
          "Credenciales inválidas o error de conexión con el servidor.",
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
                  Control operativo de tu flota en un solo lugar
                </h3>
                <p
                  style={{ fontSize: "0.94rem", lineHeight: 1.6, opacity: 0.9 }}
                >
                  Accede a tu panel para monitorear traslados en curso, revisar
                  actas digitales y coordinar servicios a domicilio.
                </p>
              </div>

              <div
                className="d-flex flex-column gap-2"
                style={{ fontSize: "0.88rem" }}
              >
                <div className="d-flex align-items-center gap-2">
                  <span>✓</span>
                  <span>Torre de control y asignación directa</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span>✓</span>
                  <span>Historial y trazabilidad por vehículo</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span>✓</span>
                  <span>Acceso autenticado por rol operativo</span>
                </div>
              </div>
            </Col>

            {/* Columna derecha: Formulario */}
            <Col lg={7} style={{ padding: "36px 28px" }}>
              <div style={{ maxWidth: "420px", margin: "0 auto" }}>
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
                    Acceso Clientes y Operaciones
                  </span>
                  <h2
                    className="fw-bold mb-1"
                    style={{
                      color: "#1c2424",
                      fontSize: "1.65rem",
                      letterSpacing: "-0.015em",
                    }}
                  >
                    Iniciar Sesión
                  </h2>
                  <p
                    style={{
                      color: "#4a5568",
                      fontSize: "0.92rem",
                      marginBottom: 0,
                    }}
                  >
                    Ingresa a tu cuenta para gestionar traslados y flotas
                  </p>
                </div>

                <Form onSubmit={manejarLogin} noValidate>
                  <Form.Group className="mb-3">
                    <Form.Label
                      style={{
                        color: "#1c2424",
                        fontWeight: 600,
                        fontSize: "0.9rem",
                      }}
                    >
                      Usuario
                    </Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="correo@empresa.cl"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={cargando}
                      style={{
                        borderRadius: "10px",
                        borderColor: "#cbd5e1",
                        padding: "11px 14px",
                        fontSize: "0.95rem",
                      }}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label
                      style={{
                        color: "#1c2424",
                        fontWeight: 600,
                        fontSize: "0.9rem",
                      }}
                    >
                      Contraseña
                    </Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Ingresa tu contraseña"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={cargando}
                      style={{
                        borderRadius: "10px",
                        borderColor: "#cbd5e1",
                        padding: "11px 14px",
                        fontSize: "0.95rem",
                      }}
                    />
                  </Form.Group>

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

                  <div className="d-grid gap-2 mt-2">
                    <Button
                      type="submit"
                      disabled={cargando}
                      className="w-100 text-white fw-semibold"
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
                          Ingresando...
                        </>
                      ) : (
                        "Ingresar"
                      )}
                    </Button>
                  </div>
                </Form>

                <div
                  className="text-center text-lg-start mt-4"
                  style={{ fontSize: "0.88rem", color: "#4a5568" }}
                >
                  ¿Aún no tienes cuenta?{" "}
                  <Link
                    to="/registro"
                    style={{
                      color: "#2f7a78",
                      fontWeight: 700,
                      textDecoration: "none",
                    }}
                  >
                    Regístrate aquí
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

export default Login;
