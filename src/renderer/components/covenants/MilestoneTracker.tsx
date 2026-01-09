interface Milestone {
  name: string;
  dueDate: string;
  completed: boolean;
}

interface Props {
  milestones: Milestone[];
}

const MilestoneTracker = ({ milestones }: Props) => {
  return (
    <>
      <h3>Milestones</h3>

      {milestones.length === 0 && (
        <p style={{ color: "#6b7280" }}>
          No milestones defined
        </p>
      )}

      <div style={{ marginTop: "12px" }}>
        {milestones.map((m, idx) => (
          <div
            key={idx}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px 12px",
              marginBottom: "8px",
              border: "1px solid #e5e7eb",
              borderRadius: "6px"
            }}
          >
            <div>
              <strong>{m.name}</strong>
              <div style={{ fontSize: "12px", color: "#6b7280" }}>
                Due: {m.dueDate}
              </div>
            </div>

            <span
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: m.completed ? "#16a34a" : "#d97706"
              }}
            >
              {m.completed ? "COMPLETED" : "PENDING"}
            </span>
          </div>
        ))}
      </div>
    </>
  );
};

export default MilestoneTracker;
