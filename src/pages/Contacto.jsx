import { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

function Contacto() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  const manejarEnvio = (e) => {
    e.preventDefault();
    setError("");
    setExito("");

    if (nombre === "" || email === "" || mensaje === "") {
      setError("Por favor, completa todos los campos.");
      return;
    }

    setExito("¡Mensaje enviado con éxito!");
    setNombre("");
    setEmail("");
    setMensaje("");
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
                  Solicita un servicio para tu empresa o flota
                </h3>
                <p style={{ fontSize: "0.94rem", lineHeight: 1.6, opacity: 0.9 }}>
                  Coordinamos directamente con tu operación para atender
                  vehículos a domicilio sin detener tu logística diaria.
                </p>
              </div>

              <div className="d-flex flex-column gap-2" style={{ fontSize: "0.88rem" }}>
                <div className="d-flex align-items-center gap-2">
                  <span>✓</span>
                  <span>Traslado de unidades punto a punto</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span>✓</span>
                  <span>Lavado corporativo a domicilio</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span>✓</span>
                  <span>Gestión de revisión técnica y grúa</span>
                </div>
              </div>
            </Col>

            {/* Columna derecha: Formulario (100% en móvil, 7 cols en PC) */}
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
                    Atención Empresas y Flotas
                  </span>
                  <h2
                    className="fw-bold mb-1"
                    style={{
                      color: "#1c2424",
                      fontSize: "1.65rem",
                      letterSpacing: "-0.015em",
                    }}
                  >
                    Contacto
                  </h2>
                  <p style={{ color: "#4a5568", fontSize: "0.92rem", marginBottom: 0 }}>
                    Solicita un servicio o cotiza la operación para tu flota
                  </p>
                </div>

                <Form onSubmit={manejarEnvio} noValidate>
                  <Form.Group className="mb-3">
                    <Form.Label
                      style={{ color: "#1c2424", fontWeight: 600, fontSize: "0.9rem" }}
                    >
                      Nombre
                    </Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Tu nombre"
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
                      Email
                    </Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Tu correo"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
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
                      Mensaje
                    </Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={4}
                      placeholder="Cuéntanos qué servicio necesitas (traslado, lavado, grúa o revisión técnica)"
                      value={mensaje}
                      onChange={(e) => setMensaje(e.target.value)}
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

                  {exito && (
                    <div
                      className="mb-3"
                      style={{
                        backgroundColor: "#edf6f5",
                        border: "1px solid #b8d0ce",
                        color: "#2c6b68",
                        borderRadius: "10px",
                        padding: "10px 14px",
                        fontSize: "0.88rem",
                        fontWeight: 600,
                      }}
                    >
                      {exito}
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
                    Enviar
                  </Button>
                </Form>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </div>
  );
}

export default Contacto;