import { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";

function Registro() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const manejarRegistro = (e) => {
    e.preventDefault();
    setError("");

    if (nombre === "" || correo === "" || password === "") {
      setError("Por favor, completa todos los campos.");
      return;
    }
    if (!correo.includes("@")) {
      setError("Por favor, ingresa un correo válido (debe contener @).");
      return;
    }
    if (password.length < 4) {
      setError("La contraseña debe tener al menos 4 caracteres.");
      return;
    }

    alert("Cuenta creada con éxito. Ahora puedes iniciar sesión.");
    navigate("/login");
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
            {/* Panel lateral izquierdo (visible en PC / Tablet grande) */}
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
                  Gestiona tu flota con trazabilidad digital
                </h3>
                <p style={{ fontSize: "0.94rem", lineHeight: 1.6, opacity: 0.9 }}>
                  Crea tu cuenta corporativa para solicitar traslados, lavado,
                  grúa o revisión técnica a domicilio sin depender de Excel ni
                  WhatsApp.
                </p>
              </div>

              <div className="d-flex flex-column gap-2" style={{ fontSize: "0.88rem" }}>
                <div className="d-flex align-items-center gap-2">
                  <span>✓</span>
                  <span>Seguimiento GPS en tiempo real</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span>✓</span>
                  <span>Actas digitales respaldadas al cierre</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span>✓</span>
                  <span>Cobertura a domicilio para empresas</span>
                </div>
              </div>
            </Col>

            {/* Columna derecha: Formulario (100% en móvil, 7 cols en PC) */}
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
                    Plataforma Corporativa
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
                  <p style={{ color: "#4a5568", fontSize: "0.92rem", marginBottom: 0 }}>
                    Regístrate para gestionar tus servicios y actas digitales
                  </p>
                </div>

                <Form onSubmit={manejarRegistro} noValidate>
                  <Form.Group className="mb-3">
                    <Form.Label
                      style={{ color: "#1c2424", fontWeight: 600, fontSize: "0.9rem" }}
                    >
                      Nombre
                    </Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Ej: Juan Pérez"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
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
                      style={{ color: "#1c2424", fontWeight: 600, fontSize: "0.9rem" }}
                    >
                      Correo
                    </Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="correo@empresa.cl"
                      value={correo}
                      onChange={(e) => setCorreo(e.target.value)}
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
                      style={{ color: "#1c2424", fontWeight: 600, fontSize: "0.9rem" }}
                    >
                      Contraseña
                    </Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Mínimo 4 caracteres"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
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

                  <Button
                    type="submit"
                    className="w-100 text-white fw-semibold mt-1"
                    style={{
                      backgroundColor: "#36827f",
                      borderColor: "#36827f",
                      borderRadius: "10px",
                      padding: "12px 20px",
                      fontSize: "0.95rem",
                    }}
                  >
                    Guardar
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