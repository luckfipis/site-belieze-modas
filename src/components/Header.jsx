import React from "react";
import { ShoppingCart } from "lucide-react";
import { COLORS } from "../utils/colors";

export default function Header({ view, setView, cartCount }) {
  return (
    <header
      style={{
        background: "#fff",
        borderBottom: `2px solid ${COLORS.pinkLight}`,
        position: "sticky",
        top: 0,
        zIndex: 20,
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 20px",
        }}
      >
        <div
          onClick={() => setView("loja")}
          style={{
            cursor: "pointer",
            fontFamily: "Georgia, serif",
            fontStyle: "italic",
            fontWeight: "bold",
            fontSize: 32,
            color: COLORS.pink,
            letterSpacing: 1,
            userSelect: "none",
          }}
        >
          Belieze
        </div>

        <nav style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <NavButton active={view === "loja"} onClick={() => setView("loja")}>
            Loja
          </NavButton>

          <NavButton
            active={view === "carrinho"}
            onClick={() => setView("carrinho")}
            style={{ position: "relative" }}
          >
            <ShoppingCart size={18} style={{ verticalAlign: -3 }} />
            {cartCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: -6,
                  right: -6,
                  background: COLORS.pink,
                  color: "#fff",
                  borderRadius: "50%",
                  fontSize: 11,
                  width: 18,
                  height: 18,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {cartCount}
              </span>
            )}
          </NavButton>
        </nav>
      </div>
    </header>
  );
}

function NavButton({ active, onClick, children, style }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? COLORS.pinkLight : "transparent",
        border: "none",
        borderRadius: 8,
        padding: "8px 12px",
        color: active ? COLORS.pinkDark : COLORS.pinkMid,
        fontWeight: 500,
        fontSize: 14,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: 4,
        ...style,
      }}
    >
      {children}
    </button>
  );
}
