import { COLORS } from "../utils/colors";

export const primaryBtnStyle = {
  background: COLORS.pink,
  color: "#fff",
  border: "none",
  borderRadius: 8,
  padding: "12px 24px",
  fontSize: 15,
  fontWeight: 500,
  cursor: "pointer",
};

export const outlineBtnStyle = {
  background: "#fff",
  color: COLORS.pink,
  border: `1px solid ${COLORS.pink}`,
  borderRadius: 8,
  padding: "12px 24px",
  fontSize: 15,
  fontWeight: 500,
  cursor: "pointer",
};

export const iconBtnStyle = {
  border: `1px solid ${COLORS.pinkLight}`,
  background: "#fff",
  borderRadius: 6,
  width: 32,
  height: 32,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  color: COLORS.pinkMid,
};

export const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 8,
  border: `1px solid ${COLORS.pinkLight}`,
  fontSize: 14,
  boxSizing: "border-box",
  marginBottom: 8,
  outline: "none",
};

export const labelStyle = {
  display: "block",
  fontSize: 13,
  color: COLORS.pinkDark,
  marginBottom: 4,
  marginTop: 8,
};

export const cardStyle = {
  border: `1px solid ${COLORS.pinkLight}`,
  borderRadius: 12,
  padding: 16,
  background: "#fff",
};
