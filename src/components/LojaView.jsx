import React from "react";
import ProductCard from "./ProductCard";
import { COLORS } from "../utils/colors";

export default function LojaView({ products, addToCart }) {
  return (
    <div>
      {/* Banner hero */}
      <div
        style={{
          background: `linear-gradient(135deg, ${COLORS.pinkBg}, ${COLORS.pinkLight})`,
          borderRadius: 16,
          padding: "48px 32px",
          textAlign: "center",
          marginBottom: 40,
        }}
      >
        <p
          style={{
            margin: "0 0 8px",
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: COLORS.pinkMid,
          }}
        >
          Nova coleção
        </p>
        <h1
          style={{
            margin: 0,
            fontFamily: "Georgia, serif",
            fontStyle: "italic",
            fontSize: 44,
            color: COLORS.pinkDark,
            lineHeight: 1.2,
          }}
        >
          Belieze Modas
        </h1>
        <p style={{ marginTop: 12, color: COLORS.pinkMid, fontSize: 16 }}>
          Peças exclusivas com o estilo que você ama
        </p>
      </div>

      {/* Grid de produtos */}
      <h2
        style={{
          fontSize: 20,
          color: COLORS.pinkDark,
          marginBottom: 20,
          fontWeight: 600,
        }}
      >
        Nossos produtos
      </h2>

      {products.length === 0 ? (
        <p style={{ color: COLORS.pinkMid, textAlign: "center", padding: 40 }}>
          Nenhum produto cadastrado ainda.
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 20,
          }}
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}
