interface Props {
  greenPct: number;
  transitionPct: number;
  nonGreenPct: number;
}

const ESGExposureChart = ({
  greenPct,
  transitionPct,
  nonGreenPct
}: Props) => {
  return (
    <>
      <h2>ESG Exposure Breakdown</h2>

      <div
        style={{
          display: "flex",
          height: "24px",
          borderRadius: "12px",
          overflow: "hidden",
          marginTop: "12px",
          boxShadow: "inset 0 0 0 1px #e5e7eb"
        }}
      >
        <div
          style={{
            width: `${greenPct}%`,
            backgroundColor: "#16a34a"
          }}
          title={`Green ${greenPct}%`}
        />

        <div
          style={{
            width: `${transitionPct}%`,
            backgroundColor: "#d97706"
          }}
          title={`Transition ${transitionPct}%`}
        />

        <div
          style={{
            width: `${nonGreenPct}%`,
            backgroundColor: "#dc2626"
          }}
          title={`Non-Green ${nonGreenPct}%`}
        />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "8px",
          fontSize: "13px",
          color: "#6b7280"
        }}
      >
        <span>Green: {greenPct}%</span>
        <span>Transition: {transitionPct}%</span>
        <span>Non-Green: {nonGreenPct}%</span>
      </div>
    </>
  );
};

export default ESGExposureChart;
