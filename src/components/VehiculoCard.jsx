import { Card, Button, Badge } from "react-bootstrap";

function VehiculoCard({ vehiculo, alHacerClic }) {
  return (
    <Card
      className="h-100 w-100 border-0"
      style={{
        maxWidth: "22rem",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 6px 20px rgba(15, 23, 42, 0.06)",
        border: "1px solid #e6eded",
      }}
    >
      <div
        style={{
          height: "190px",
          backgroundColor: "#f8fafa",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <Card.Img
          variant="top"
          src={vehiculo.imagen}
          alt={`${vehiculo.marca} ${vehiculo.modelo}`}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <Badge
          bg="light"
          text="dark"
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            border: "1px solid #d1e3e1",
            fontWeight: 700,
            letterSpacing: "0.04em",
          }}
        >
          {vehiculo.patente}
        </Badge>
      </div>

      <Card.Body className="d-flex flex-column justify-content-between p-4">
        <div>
          <Card.Title
            className="fw-bold mb-2"
            style={{ color: "#1c2424", fontSize: "1.15rem" }}
          >
            {vehiculo.marca} {vehiculo.modelo}
          </Card.Title>
          <Card.Text style={{ color: "#4a5568", fontSize: "0.92rem" }}>
            Patente:{" "}
            <strong style={{ color: "#1e293b" }}>{vehiculo.patente}</strong>
            <br />
            Precio:{" "}
            <span
              style={{
                color: "#2f7a78",
                fontWeight: 800,
                fontSize: "1.08rem",
              }}
            >
              ${vehiculo.precio.toLocaleString("es-CL")}
            </span>
          </Card.Text>
        </div>

        <Button
          className="w-100 fw-semibold mt-3"
          style={{
            backgroundColor: "#36827f",
            borderColor: "#36827f",
            borderRadius: "10px",
            padding: "10px 16px",
          }}
          onClick={() => alHacerClic(vehiculo)}
        >
          Seleccionar Auto
        </Button>
      </Card.Body>
    </Card>
  );
}

export default VehiculoCard;