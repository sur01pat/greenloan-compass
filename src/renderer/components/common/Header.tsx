const Header = () => {
  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 24px",
        borderBottom: "1px solid #e5e7eb",
        backgroundColor: "#ffffff"
      }}
    >
      <h2 style={{ margin: 0 }}>GreenLoan Compass</h2>

      <div style={{ fontSize: "14px", color: "#6b7280" }}>
        ESG-aware loan monitoring
      </div>
    </header>
  );
};

export default Header;
