import { Alert } from "../../../backend/models/Alert";

interface Props {
  alerts: Alert[];
}

const AlertsPanel = ({ alerts }: Props) => {
  return (
    <>
      <h2>Alerts</h2>

      {alerts.length === 0 && (
        <p style={{ color: "#16a34a" }}>All loans are healthy</p>
      )}

      {alerts.map((alert) => (
        <div
          key={alert.alertId}
          style={{
            padding: "12px 16px",
            marginBottom: "8px",
            borderRadius: "6px",
            backgroundColor:
              alert.severity === "HIGH" ? "#fee2e2" : "#fef3c7"
          }}
        >
          <strong>{alert.loanId}</strong> — {alert.message}
        </div>
      ))}
    </>
  );
};

export default AlertsPanel;
