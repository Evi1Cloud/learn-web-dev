const placeholderStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "160px",
  width: "100%",
  padding: "40px",
  color: "#666666",
  fontSize: "16px",
  textAlign: "center",
};

export function LoadingState({ message = "Загрузка..." }) {
  return <div style={placeholderStyle}>{message}</div>;
}

export function EmptyState({ message }) {
  return <div style={placeholderStyle}>{message}</div>;
}
