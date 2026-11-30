import { Container, Row, Col, Alert, Form, InputGroup } from "react-bootstrap";
import { useState } from "react";
import VehiculoCard from "../components/VehiculoCard";
import { vehiculos } from "../data/vehiculos";

function Catalogo() {
  const [autoSeleccionado, setAutoSeleccionado] = useState(null);
  const [busqueda, setBusqueda] = useState("");

  const vehiculosFiltrados = vehiculos.filter((auto) => {
    const texto = `${auto.marca} ${auto.modelo} ${auto.patente}`.toLowerCase();
    return texto.includes(busqueda.toLowerCase());
  });

  return (
    <div style={{ backgroundColor: "#f4f8f8", minHeight: "calc(100vh - 80px)" }}>
      {/* Encabezado de página */}
      <section
        style={{
          background: "linear-gradient(180deg, #eaf3f2 0%, #f4f8f8 100%)",
          padding: "40px 16px 28px",
        }}
      >
        <Container style={{ maxWidth: "1140px" }}>
          <div className="text-center mx-auto" style={{ maxWidth: "680px" }}>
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
              Flota Disponible · Holding Cars
            </span>

            <h1
              className="fw-bold mb-2"
              style={{ color: "#1c2424", fontSize: "clamp(1.8rem, 3.2vw, 2.4rem)" }}
            >
              Catálogo de Vehículos
            </h1>
            <p style={{ color: "#4a5568", fontSize: "1rem" }}>
              Explora nuestras unidades inspeccionadas y listas para operación o arriendo corporativo.
            </p>
          </div>

          {/* Buscador */}
          <div className="mx-auto mt-4" style={{ maxWidth: "460px" }}>
            <InputGroup className="shadow-sm" style={{ borderRadius: "12px", overflow: "hidden" }}>
              <Form.Control
                type="text"
                placeholder="Buscar por marca, modelo o patente..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                style={{
                  border: "1px solid #cde0de",
                  padding: "12px 16px",
                  fontSize: "0.95rem",
                }}
              />
            </InputGroup>
          </div>
        </Container>
      </section>

      {/* Grilla de vehículos */}
      <Container style={{ maxWidth: "1140px" }} className="pb-5 pt-2">
        {autoSeleccionado && (
          <Alert
            variant="success"
            dismissible
            onClose={() => setAutoSeleccionado(null)}
            className="text-center shadow-sm mb-4"
            style={{ borderRadius: "12px" }}
          >
            ¡Has seleccionado el{" "}
            <strong>
              {autoSeleccionado.marca} {autoSeleccionado.modelo}
            </strong>{" "}
            (Patente: {autoSeleccionado.patente})!
          </Alert>
        )}

        {vehiculosFiltrados.length === 0 ? (
          <div className="text-center py-5 text-muted">
            No se encontraron vehículos que coincidan con "{busqueda}".
          </div>
        ) : (
          <Row className="g-4 justify-content-center">
            {vehiculosFiltrados.map((auto) => (
              <Col lg={4} md={6} key={auto.id} className="d-flex justify-content-center">
                <VehiculoCard vehiculo={auto} alHacerClic={setAutoSeleccionado} />
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
}

export default Catalogo;