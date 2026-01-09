interface Covenant {
  name: string;
  status: "OK" | "WATCH" | "BREACH";
  lastReviewed: string;
}

interface Props {
  covenants: Covenant[];
}

const statusColor = (status: Covenant["status"]) => {
  switch (status) {
    case "OK":
      return "#16a34a";
    case "WATCH":
      return "#d97706";
    case "BREACH":
      return "#dc2626";
  }
};

const CovenantsPanel = ({ covenants }: Props) => {
  return (
    <>
      <h3>Covenants</h3>

      {covenants.length === 0 && (
        <p style={{ color: "#6b7280" }}>
          No covenants defined for this loan
        </p>
      )}

      {covenants.map((covenant, idx) => (
        <div
          key={idx}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "12px",
            marginBottom: "8px",
            border: "1px solid #e5e7eb",
            borderRadius: "6px"
          }}
        >
          <div>
            <strong>{covenant.name}</strong>
            <div style={{ fontSize: "12px", color: "#6b7280" }}>
              Last reviewed: {covenant.lastReviewed}
            </div>
          </div>

          <span
            style={{
              color: "white",
              backgroundColor: statusColor(covenant.status),
              padding: "4px 10px",
              borderRadius: "12px",
              fontSize: "12px",
              height: "fit-content"
            }}
          >
            {covenant.status}
          </span>
        </div>
      ))}
    </>
  );
};

export default CovenantsPanel;
