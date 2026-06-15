import React from "react";
import { COLORS } from "../utils/colors";

export default function Footer() {
  return (
    <footer
      style={{
        background: COLORS.pinkBg,
        padding: "24px 20px",
        textAlign: "center",
        color: COLORS.pinkMid,
        fontSize: 13,
        marginTop: 60,
      }}
    >
      <p style={{ margin: 0, fontWeight: 500 }}>
        Belieze Modas — Moda feminina com estilo e qualidade
      </p>
      <p style={{ margin: "4px 0 0" }}>
        Instagram:{" "}
        <a
          href="https://instagram.com/belieze_modas"
          target="_blank"
          rel="noreferrer"
          style={{ color: COLORS.pink }}
        >
          @belieze_modas
        </a>{" "}
        · Facebook:{" "}
        <a
          href="https://facebook.com/beliezemodas"
          target="_blank"
          rel="noreferrer"
          style={{ color: COLORS.pink }}
        >
          /beliezemodas
        </a>
      </p>
    </footer>
  );
}
