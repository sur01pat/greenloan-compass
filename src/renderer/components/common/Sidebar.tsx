const Sidebar = () => {
  return (
    <aside
      style={{
        width: "220px",
        borderRight: "1px solid #e5e7eb",
        padding: "16px",
        backgroundColor: "#f9fafb",
        height: "100vh"
      }}
    >
      <nav>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          <li style={{ marginBottom: "12px", fontWeight: 600 }}>
            Portfolio
          </li>
          <li style={{ marginBottom: "12px", color: "#6b7280" }}>
            Loans
          </li>
          <li style={{ marginBottom: "12px", color: "#6b7280" }}>
            ESG Insights
          </li>
          <li style={{ marginBottom: "12px", color: "#6b7280" }}>
            Reports
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
