import { Container, Row, Col, Alert } from "react-bootstrap";
import { useState } from "react";
import { Link } from "react-router-dom";
import VehiculoCard from "../components/VehiculoCard";
import { vehiculos } from "../data/vehiculos";

function Home() {
  const [autoSeleccionado, setAutoSeleccionado] = useState(null);

  const metricas = [
    { valor: "+1.500", descripcion: "servicios mensuales" },
    { valor: "~70", descripcion: "traslados diarios" },
    { valor: "4", descripcion: "tipos de servicio en una sola plataforma" },
  ];

  return (
    <div style={{ backgroundColor: "#f4f8f8", minHeight: "100vh" }}>
      {/* 1. HERO + RUTA + MÉTRICAS (RESPONSIVE PC Y MÓVIL) */}
      <section
        style={{
          background: "linear-gradient(180deg, #eaf3f2 0%, #f1f7f6 100%)",
          padding: "48px 16px 56px",
        }}
      >
        <Container style={{ maxWidth: "1140px" }}>
          <Row className="align-items-center g-4 g-lg-5 mb-5">
            {/* Columna Izquierda: Textos y Botones */}
            <Col lg={7}>
              <div
                className="d-inline-block mb-3"
                style={{
                  backgroundColor: "#ffffff",
                  color: "#2f7a78",
                  border: "1px solid #cde0de",
                  borderRadius: "999px",
                  padding: "6px 14px",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                }}
              >
                Solución Automotriz · Flotas corporativas
              </div>

              <div
                className="mb-2"
                style={{
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: "#1e293b",
                }}
              >
                HOLDING{" "}
                <span style={{ color: "transparent", WebkitTextStroke: "1px #48a9a6" }}>
                  CARS
                </span>
              </div>

              <h1
                className="mb-3"
                style={{
                  fontSize: "clamp(2rem, 3.8vw, 2.85rem)",
                  lineHeight: 1.15,
                  fontWeight: 800,
                  color: "#1c2424",
                  letterSpacing: "-0.02em",
                }}
              >
                Tu flota, atendida a domicilio y trazable de punta a punta
              </h1>

              <p
                className="mb-4"
                style={{
                  fontSize: "1.05rem",
                  lineHeight: 1.6,
                  color: "#4a5568",
                  maxWidth: "580px",
                }}
              >
                Traslado, lavado, grúa y revisión técnica en un solo partner. Sin
                Excel ni WhatsApp improvisado: asignación, GPS y actas digitales.
              </p>

              {/* Botones: en fila en PC, apilados en móvil */}
              <div className="d-flex flex-column flex-sm-row gap-3 mb-4">
                <Link
                  to="/contacto"
                  className="btn text-white fw-semibold"
                  style={{
                    backgroundColor: "#36827f",
                    borderColor: "#36827f",
                    borderRadius: "10px",
                    padding: "13px 26px",
                    fontSize: "0.95rem",
                  }}
                >
                  Solicitar un servicio
                </Link>
                <Link
                  to="/nosotros"
                  className="btn fw-semibold"
                  style={{
                    backgroundColor: "transparent",
                    color: "#2c6b68",
                    borderColor: "#b8d0ce",
                    borderRadius: "10px",
                    padding: "13px 26px",
                    fontSize: "0.95rem",
                  }}
                >
                  Conocer Holding Cars
                </Link>
              </div>

              <div className="d-flex flex-wrap gap-2">
                {["Servicio a domicilio", "Trazabilidad digital", "Hecho para empresas"].map(
                  (chip) => (
                    <span
                      key={chip}
                      style={{
                        backgroundColor: "#ffffff",
                        color: "#1e293b",
                        border: "1px solid #e2e8f0",
                        borderRadius: "999px",
                        padding: "7px 14px",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
                      }}
                    >
                      {chip}
                    </span>
                  )
                )}
              </div>
            </Col>

            {/* Columna Derecha: Gráfico Origen -> Destino */}
            <Col lg={5}>
              <div
                style={{
                  background: "linear-gradient(180deg, #f8fafa 0%, #ffffff 100%)",
                  border: "1px solid #e2e8f0",
                  borderRadius: "20px",
                  padding: "28px 20px 20px",
                  boxShadow: "0 8px 24px rgba(15, 23, 42, 0.04)",
                }}
              >
                <svg viewBox="0 0 340 160" style={{ width: "100%", height: "auto", display: "block" }} fill="none">
                  <path
                    d="M 55 130 C 100 130, 115 65, 175 75 C 235 85, 255 135, 285 50"
                    stroke="#48a9a6"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="55" cy="130" r="8" stroke="#48a9a6" strokeWidth="2.2" fill="#ffffff" />
                  <text x="38" y="152" fill="#475569" fontSize="11" fontWeight="500">Origen</text>
                  <circle cx="285" cy="50" r="8" stroke="#48a9a6" strokeWidth="2.2" fill="#ffffff" />
                  <text x="263" y="33" fill="#475569" fontSize="11" fontWeight="500">Destino</text>
                </svg>
              </div>
            </Col>
          </Row>

          {/* Tarjetas de métricas: 3 columnas en PC, 1 columna en móvil */}
          <Row className="g-3">
            {metricas.map((item) => (
              <Col md={4} key={item.valor}>
                <div
                  className="text-center h-100 d-flex flex-column justify-content-center"
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e6eded",
                    borderRadius: "16px",
                    padding: "24px 16px",
                    boxShadow: "0 4px 14px rgba(15, 23, 42, 0.03)",
                  }}
                >
                  <div style={{ color: "#36948c", fontSize: "2.1rem", fontWeight: 800, lineHeight: 1.15, marginBottom: "6px" }}>
                    {item.valor}
                  </div>
                  <div style={{ color: "#4a5568", fontSize: "0.95rem", fontWeight: 500 }}>
                    {item.descripcion}
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 2. CATÁLOGO DE VEHÍCULOS */}
      <Container style={{ maxWidth: "1140px" }} className="py-5">
        {autoSeleccionado && (
          <Alert variant="success" className="text-center shadow-sm">
            ¡Has seleccionado el {autoSeleccionado.marca} {autoSeleccionado.modelo}!
          </Alert>
        )}

        <h2 className="text-center mb-4 fw-bold" style={{ color: "#1c2424", fontSize: "1.85rem" }}>
          Catálogo de Vehículos
        </h2>
        <Row className="justify-content-center g-4">
          {vehiculos.map((auto) => (
            <Col lg={4} md={6} key={auto.id} className="d-flex justify-content-center">
              <VehiculoCard vehiculo={auto} alHacerClic={setAutoSeleccionado} />
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

export default Home;