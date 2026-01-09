interface Props {
  count: number;
}

const AlertBadge = ({ count }: Props) => {
  if (count === 0) return null;

  return (
    <span
      style={{
        backgroundColor: "#dc2626",
        color: "white",
        borderRadius: "12px",
        padding: "2px 8px",
        fontSize: "12px",
        fontWeight: 600,
        marginLeft: "6px"
      }}
    >
      {count}
    </span>
  );
};

export default AlertBadge;
