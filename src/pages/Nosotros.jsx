import { Container, Row, Col, Image, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

function Nosotros() {
  const pilares = [
    {
      titulo: "A domicilio",
      descripcion:
        "Atendemos donde está la flota, en distintas ubicaciones de Chile.",
      icono: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#36827f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
    {
      titulo: "Cuatro servicios, un flujo",
      descripcion:
        "Traslado, lavado, grúa y revisión técnica bajo la misma operación.",
      icono: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#36827f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="4" y1="8" x2="14" y2="8" />
          <line x1="4" y1="12" x2="11" y2="12" />
          <line x1="4" y1="16" x2="9" y2="16" />
          <circle cx="17" cy="10" r="3" />
          <path d="M15 16l4-4" />
        </svg>
      ),
    },
    {
      titulo: "Hecho para flotas",
      descripcion:
        "Para empresas que necesitan tercerizar con control y evidencia digital.",
      icono: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#36827f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <line x1="12" y1="2" x2="12" y2="6" />
          <line x1="12" y1="18" x2="12" y2="22" />
          <line x1="2" y1="12" x2="6" y2="12" />
          <line x1="18" y1="12" x2="22" y2="12" />
        </svg>
      ),
    },
  ];

  const segmentos = [
    {
      titulo: "Empresas con flota propia",
      icono: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#36827f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
    {
      titulo: "Concesionarias",
      icono: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#36827f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
          <circle cx="7" cy="17" r="2" />
          <circle cx="17" cy="17" r="2" />
        </svg>
      ),
    },
    {
      titulo: "Rent a car y leasing",
      icono: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#36827f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <line x1="7" y1="9" x2="17" y2="9" />
          <line x1="7" y1="13" x2="13" y2="13" />
        </svg>
      ),
    },
  ];

  const pasos = [
    {
      numero: "1",
      titulo: "Solicitas",
      descripcion:
        "Completas el servicio, la ruta y tus datos de contacto. Te respondemos sin necesidad de crear una cuenta.",
    },
    {
      numero: "2",
      titulo: "Se asigna un conductor",
      descripcion:
        "La torre de control confirma y asigna al conductor disponible.",
    },
    {
      numero: "3",
      titulo: "Sigues el servicio en tiempo real",
      descripcion:
        "Estados y ubicación actualizados mientras el servicio está en curso.",
    },
    {
      numero: "4",
      titulo: "Recibes el acta digital",
      descripcion:
        "Al finalizar, queda registro trazable del servicio realizado.",
    },
  ];

  const desarrolladores = [
    {
      nombre: "Johanna Vegas",
      rol: "Desarrollo FullStack",
      imagen: "/img/img1.jpg",
    },
    {
      nombre: "Andrea Mascareño",
      rol: "Desarrollo FullStack",
      imagen: "/img/img3.jpg",
    },
    {
      nombre: "Diego Pino",
      rol: "Desarrollo FullStack",
      imagen: "/img/img2.jpg",
    },
  ];

  return (
    <div style={{ backgroundColor: "#f4f8f8", minHeight: "100vh", paddingBottom: "56px" }}>
      {/* 1. SOBRE HOLDING CARS + PILARES */}
      <section
        style={{
          background: "linear-gradient(180deg, #eaf3f2 0%, #f4f8f8 100%)",
          padding: "44px 16px 36px",
        }}
      >
        <Container style={{ maxWidth: "1140px" }}>
          <Row className="align-items-center g-4 g-lg-5">
            {/* Columna Izquierda: Historia y Descripción */}
            <Col lg={6}>
              <h1
                className="mb-3"
                style={{
                  fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                  fontWeight: 800,
                  color: "#1c2424",
                  letterSpacing: "-0.015em",
                }}
              >
                Sobre Holding Cars
              </h1>

              <p className="mb-3" style={{ fontSize: "1rem", lineHeight: 1.65, color: "#4a5568" }}>
                Empresa chilena especializada en soluciones de lavado y cuidado de vehículos para{" "}
                <strong style={{ color: "#1c2424", fontWeight: 700 }}>
                  empresas y flotas corporativas.
                </strong>
              </p>

              <p className="mb-3" style={{ fontSize: "1rem", lineHeight: 1.65, color: "#4a5568" }}>
                Nuestra propuesta es un servicio{" "}
                <strong style={{ color: "#1c2424", fontWeight: 700 }}>
                  integral y a domicilio:
                </strong>{" "}
                vamos donde está el vehículo, sin que tu equipo tenga que trasladarlo. Así mantienes la operación en marcha con comodidad, eficiencia y un estándar alto de cuidado, sin importar dónde se encuentren las unidades.
              </p>

              <p className="mb-0" style={{ fontSize: "1rem", lineHeight: 1.65, color: "#4a5568" }}>
                Unificamos{" "}
                <strong style={{ color: "#1c2424", fontWeight: 700 }}>
                  traslado, lavado, revisión técnica y grúa
                </strong>{" "}
                en un solo flujo operativo, con trazabilidad digital para dejar atrás la gestión manual por Excel y WhatsApp.
              </p>
            </Col>

            {/* Columna Derecha: Tarjetas de Pilares */}
            <Col lg={6}>
              <div className="d-flex flex-column gap-3">
                {pilares.map((pilar) => (
                  <div
                    key={pilar.titulo}
                    className="d-flex align-items-start gap-3"
                    style={{
                      backgroundColor: "#ffffff",
                      border: "1px solid #e6eded",
                      borderRadius: "16px",
                      padding: "20px 18px",
                      boxShadow: "0 4px 14px rgba(15, 23, 42, 0.03)",
                    }}
                  >
                    <div
                      className="d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "10px",
                        backgroundColor: "#edf6f5",
                        marginTop: "2px",
                      }}
                    >
                      {pilar.icono}
                    </div>
                    <div>
                      <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#1c2424", marginBottom: "4px" }}>
                        {pilar.titulo}
                      </h3>
                      <p style={{ fontSize: "0.92rem", lineHeight: 1.48, color: "#4a5568", marginBottom: 0 }}>
                        {pilar.descripcion}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 2. PARA QUIÉN ES */}
      <section style={{ backgroundColor: "#f4f8f8", padding: "36px 16px 40px", borderTop: "1px solid #e6eded" }}>
        <Container style={{ maxWidth: "1140px" }}>
          <h2 className="mb-2" style={{ fontSize: "1.75rem", fontWeight: 800, color: "#1c2424", letterSpacing: "-0.015em" }}>
            Para quién es
          </h2>
          <p className="mb-4" style={{ fontSize: "1rem", lineHeight: 1.55, color: "#4a5568" }}>
            Operaciones corporativas que necesitan movilidad y cuidado de vehículos sin fricción.
          </p>

          <Row className="g-3">
            {segmentos.map((seg) => (
              <Col md={4} key={seg.titulo}>
                <div
                  className="d-flex align-items-center gap-3 h-100"
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e6eded",
                    borderRadius: "14px",
                    padding: "16px 20px",
                    boxShadow: "0 4px 14px rgba(15, 23, 42, 0.03)",
                  }}
                >
                  <div
                    className="d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: "38px",
                      height: "38px",
                      borderRadius: "10px",
                      backgroundColor: "#edf6f5",
                    }}
                  >
                    {seg.icono}
                  </div>
                  <span style={{ fontSize: "1rem", fontWeight: 700, color: "#1c2424" }}>
                    {seg.titulo}
                  </span>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 3. CÓMO FUNCIONA */}
      <section
        style={{
          backgroundColor: "#f4f8f8",
          padding: "36px 16px 40px",
          borderTop: "1px solid #e6eded",
        }}
      >
        <Container style={{ maxWidth: "1140px" }}>
          <h2
            className="mb-2"
            style={{
              fontSize: "1.75rem",
              fontWeight: 800,
              color: "#1c2424",
              letterSpacing: "-0.015em",
            }}
          >
            Cómo funciona
          </h2>
          <p
            className="mb-4"
            style={{
              fontSize: "1rem",
              lineHeight: 1.55,
              color: "#4a5568",
            }}
          >
            Del pedido al acta digital, sin perder el hilo por WhatsApp.
          </p>

          {/* 2x2 en PC, 1 columna en móvil */}
          <Row className="g-3">
            {pasos.map((paso) => (
              <Col md={6} key={paso.numero}>
                <div
                  className="d-flex align-items-start gap-3 h-100"
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e6eded",
                    borderRadius: "16px",
                    padding: "20px 18px",
                    boxShadow: "0 4px 14px rgba(15, 23, 42, 0.03)",
                  }}
                >
                  <div
                    className="d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: "34px",
                      height: "34px",
                      borderRadius: "50%",
                      backgroundColor: "#e3f1ef",
                      color: "#2f7a78",
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      marginTop: "2px",
                    }}
                  >
                    {paso.numero}
                  </div>

                  <div>
                    <h3
                      style={{
                        fontSize: "1.05rem",
                        fontWeight: 700,
                        color: "#1c2424",
                        marginBottom: "4px",
                      }}
                    >
                      {paso.titulo}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.92rem",
                        lineHeight: 1.5,
                        color: "#4a5568",
                        marginBottom: 0,
                      }}
                    >
                      {paso.descripcion}
                    </p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 4. SERVICIOS */}
      <section
        style={{
          backgroundColor: "#f4f8f8",
          padding: "36px 16px 32px",
          borderTop: "1px solid #e6eded",
        }}
      >
        <Container style={{ maxWidth: "1140px" }}>
          <h2
            className="mb-2"
            style={{
              fontSize: "1.75rem",
              fontWeight: 800,
              color: "#1c2424",
              letterSpacing: "-0.015em",
            }}
          >
            Servicios
          </h2>
          <p
            style={{
              fontSize: "1rem",
              lineHeight: 1.55,
              color: "#4a5568",
              marginBottom: 0,
            }}
          >
            Cuatro operaciones de flota, un solo flujo de trabajo.
          </p>
        </Container>
      </section>

      {/* 5. MISIÓN Y VISIÓN */}
      <Container style={{ maxWidth: "1140px" }} className="mb-4 pt-2">
        <Row className="g-3">
          <Col md={6}>
            <div
              className="h-100"
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #e6eded",
                borderRadius: "16px",
                padding: "28px 24px",
                boxShadow: "0 4px 14px rgba(15, 23, 42, 0.03)",
              }}
            >
              <h4 className="fw-bold mb-2" style={{ color: "#2f7a78", fontSize: "1.2rem" }}>
                Nuestra Misión
              </h4>
              <p style={{ color: "#4a5568", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: 0 }}>
                Brindar soluciones de movilidad flexibles y seguras, garantizando que cada entrega y retiro de vehículo esté respaldado por actas digitales claras y precisas.
              </p>
            </div>
          </Col>

          <Col md={6}>
            <div
              className="h-100"
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #e6eded",
                borderRadius: "16px",
                padding: "28px 24px",
                boxShadow: "0 4px 14px rgba(15, 23, 42, 0.03)",
              }}
            >
              <h4 className="fw-bold mb-2" style={{ color: "#2f7a78", fontSize: "1.2rem" }}>
                Nuestra Visión
              </h4>
              <p style={{ color: "#4a5568", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: 0 }}>
                Ser la empresa líder en traslado de vehículos, reconocida por innovar en la seguridad implementando actas digitales y proteger la confianza de clientes y choferes.
              </p>
            </div>
          </Col>
        </Row>
      </Container>

      {/* 6. DESARROLLADORES DEL PROYECTO */}
      <Container style={{ maxWidth: "1140px" }}>
        <div
          className="text-center"
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e6eded",
            borderRadius: "18px",
            padding: "36px 24px",
            boxShadow: "0 4px 16px rgba(15, 23, 42, 0.03)",
          }}
        >
          <span
            className="d-inline-block mb-2"
            style={{
              backgroundColor: "#edf6f5",
              color: "#2f7a78",
              borderRadius: "999px",
              padding: "5px 14px",
              fontSize: "0.8rem",
              fontWeight: 600,
            }}
          >
            Ingeniería en Informática - Duoc UC
          </span>
          <h3 className="fw-bold mb-4" style={{ color: "#1c2424", fontSize: "1.5rem" }}>
            Desarrolladores del Proyecto
          </h3>

          <Row className="justify-content-center g-3 mb-4">
            {desarrolladores.map((dev) => (
              <Col md={4} sm={6} key={dev.nombre}>
                <Card
                  className="h-100 py-3"
                  style={{
                    backgroundColor: "#f8fbfb",
                    border: "1px solid #e6eded",
                    borderRadius: "16px",
                  }}
                >
                  <div className="d-flex justify-content-center mb-3">
                    <Image
                      src={dev.imagen}
                      alt={dev.nombre}
                      roundedCircle
                      style={{
                        width: "110px",
                        height: "110px",
                        objectFit: "cover",
                        border: "3px solid #48a9a6",
                      }}
                    />
                  </div>
                  <Card.Body className="pt-1 pb-2">
                    <Card.Title className="fw-bold" style={{ color: "#1c2424", fontSize: "1.05rem" }}>
                      {dev.nombre}
                    </Card.Title>
                    <Card.Subtitle style={{ color: "#36827f", fontSize: "0.88rem" }}>
                      {dev.rol}
                    </Card.Subtitle>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          <Link
            to="/contacto"
            className="btn text-white fw-semibold"
            style={{
              backgroundColor: "#36827f",
              borderColor: "#36827f",
              borderRadius: "10px",
              padding: "11px 28px",
              fontSize: "0.95rem",
            }}
          >
            Contáctanos
          </Link>
        </div>
      </Container>
    </div>
  );
}

export default Nosotros;