interface CovenantEvent {
  date: string;
  title: string;
  description: string;
  status: "OK" | "WATCH" | "BREACH";
}

interface Props {
  events: CovenantEvent[];
}

const statusDotColor = (status: CovenantEvent["status"]) => {
  switch (status) {
    case "OK":
      return "#16a34a";
    case "WATCH":
      return "#d97706";
    case "BREACH":
      return "#dc2626";
  }
};

const CovenantTimeline = ({ events }: Props) => {
  return (
    <>
      <h3>Covenant Timeline</h3>

      {events.length === 0 && (
        <p style={{ color: "#6b7280" }}>
          No covenant activity recorded
        </p>
      )}

      <div style={{ marginTop: "16px" }}>
        {events.map((event, idx) => (
          <div
            key={idx}
            style={{
              display: "flex",
              gap: "16px",
              marginBottom: "16px"
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                backgroundColor: statusDotColor(event.status),
                marginTop: "6px"
              }}
            />

            <div>
              <div style={{ fontSize: "13px", color: "#6b7280" }}>
                {event.date}
              </div>
              <strong>{event.title}</strong>
              <p style={{ margin: "4px 0", fontSize: "14px" }}>
                {event.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default CovenantTimeline;
