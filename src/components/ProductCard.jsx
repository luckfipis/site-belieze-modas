import React from "react";
import { COLORS } from "../utils/colors";
import { formatBRL } from "../utils/format";
import { primaryBtnStyle } from "../styles/shared";

export default function ProductCard({ product, onAddToCart }) {
  const outOfStock = product.stock <= 0;

  return (
    <div
      style={{
        border: `1px solid ${COLORS.pinkLight}`,
        borderRadius: 12,
        overflow: "hidden",
        background: "#fff",
        display: "flex",
        flexDirection: "column",
        transition: "box-shadow 0.2s",
      }}
    >
      <div style={{ position: "relative", overflow: "hidden" }}>
        <img
          src={product.img}
          alt={product.name}
          style={{
            width: "100%",
            height: 240,
            objectFit: "cover",
            display: "block",
            filter: outOfStock ? "grayscale(60%)" : "none",
          }}
        />
        {outOfStock && (
          <div
            style={{
              position: "absolute",
              top: 10,
              left: 10,
              background: "#a32d2d",
              color: "#fff",
              fontSize: 11,
              fontWeight: 600,
              padding: "4px 10px",
              borderRadius: 6,
            }}
          >
            Esgotado
          </div>
        )}
        {!outOfStock && product.stock <= 3 && (
          <div
            style={{
              position: "absolute",
              top: 10,
              left: 10,
              background: COLORS.pink,
              color: "#fff",
              fontSize: 11,
              fontWeight: 600,
              padding: "4px 10px",
              borderRadius: 6,
            }}
          >
            Últimas unidades
          </div>
        )}
      </div>

      <div
        style={{ padding: 14, flex: 1, display: "flex", flexDirection: "column" }}
      >
        <h3 style={{ margin: "0 0 6px", fontSize: 16, color: COLORS.pinkDeep }}>
          {product.name}
        </h3>
        <p
          style={{
            margin: "0 0 4px",
            fontSize: 20,
            fontWeight: 600,
            color: COLORS.pink,
          }}
        >
          {formatBRL(product.price)}
        </p>
        <p
          style={{
            margin: "0 0 12px",
            fontSize: 12,
            color: outOfStock ? "#a32d2d" : COLORS.pinkMid,
          }}
        >
          {outOfStock ? "Sem estoque" : `${product.stock} disponíveis`}
        </p>

        <button
          onClick={() => !outOfStock && onAddToCart(product)}
          disabled={outOfStock}
          style={{
            ...primaryBtnStyle,
            marginTop: "auto",
            width: "100%",
            opacity: outOfStock ? 0.5 : 1,
            cursor: outOfStock ? "not-allowed" : "pointer",
          }}
        >
          {outOfStock ? "Produto esgotado" : "Adicionar ao carrinho"}
        </button>
      </div>
    </div>
  );
}
