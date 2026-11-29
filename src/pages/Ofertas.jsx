import { useState } from "react";
import { Container, Row, Col, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";
import VehiculoCard from "../components/VehiculoCard";
import { vehiculos } from "../data/vehiculos";

function Ofertas() {
  const [autoSeleccionado, setAutoSeleccionado] = useState(null);
  const ofertas = vehiculos.filter((v) => v.categoria === "Oferta");

  return (
    <div style={{ backgroundColor: "#f4f8f8", minHeight: "100vh", paddingBottom: "56px" }}>
      {/* ENCABEZADO DE OFERTAS */}
      <section
        style={{
          background: "linear-gradient(180deg, #eaf3f2 0%, #f4f8f8 100%)",
          padding: "48px 16px 32px",
        }}
      >
        <Container style={{ maxWidth: "1140px" }}>
          <div className="text-center">
            <span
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
              Tarifas Preferenciales · Flotas y Empresas
            </span>

            <h1
              className="fw-bold mb-2"
              style={{
                color: "#1c2424",
                fontSize: "clamp(1.75rem, 3.2vw, 2.35rem)",
                letterSpacing: "-0.015em",
              }}
            >
              Las mejores Ofertas
            </h1>

            <p
              style={{
                maxWidth: "640px",
                margin: "0 auto",
                color: "#4a5568",
                fontSize: "1.02rem",
                lineHeight: 1.6,
              }}
            >
              Aprovecha nuestras condiciones especiales en vehículos y planes de
              traslado con trazabilidad digital incluida.
            </p>
          </div>
        </Container>
      </section>

      {/* LISTADO DE VEHÍCULOS EN OFERTA */}
      <Container style={{ maxWidth: "1140px" }}>
        {autoSeleccionado && (
          <Alert
            variant="success"
            className="text-center shadow-sm mb-4 mx-auto"
            style={{ borderRadius: "12px", maxWidth: "720px" }}
          >
            ¡Has seleccionado la oferta del{" "}
            <strong>
              {autoSeleccionado.marca} {autoSeleccionado.modelo}
            </strong>
            !{" "}
            <Link
              to="/contacto"
              style={{ color: "#14532d", fontWeight: 700, textDecoration: "underline" }}
            >
              Solicítalo aquí
            </Link>
          </Alert>
        )}

        {ofertas.length > 0 ? (
          <Row className="justify-content-center g-4">
            {ofertas.map((auto) => (
              <Col lg={4} md={6} key={auto.id} className="d-flex justify-content-center">
                <VehiculoCard
                  vehiculo={auto}
                  alHacerClic={setAutoSeleccionado}
                />
              </Col>
            ))}
          </Row>
        ) : (
          <div
            className="text-center mx-auto"
            style={{
              maxWidth: "500px",
              backgroundColor: "#ffffff",
              border: "1px solid #e6eded",
              borderRadius: "16px",
              padding: "36px 24px",
              boxShadow: "0 4px 14px rgba(15, 23, 42, 0.03)",
            }}
          >
            <p style={{ color: "#4a5568", marginBottom: "18px", fontSize: "0.98rem" }}>
              Por el momento no hay vehículos marcados en categoría{" "}
              <strong>Oferta</strong>.
            </p>
            <Link
              to="/"
              className="btn text-white fw-semibold"
              style={{
                backgroundColor: "#36827f",
                borderColor: "#36827f",
                borderRadius: "10px",
                padding: "11px 24px",
                fontSize: "0.94rem",
              }}
            >
              Ver catálogo completo
            </Link>
          </div>
        )}
      </Container>
    </div>
  );
}

export default Ofertas;