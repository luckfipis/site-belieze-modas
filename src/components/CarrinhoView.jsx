import React from "react";
import { ShoppingCart, Minus, Plus, Trash2 } from "lucide-react";
import { COLORS } from "../utils/colors";
import { formatBRL } from "../utils/format";
import { primaryBtnStyle, outlineBtnStyle, iconBtnStyle } from "../styles/shared";

export default function CarrinhoView({
  cart,
  changeQty,
  removeFromCart,
  cartTotal,
  goToCheckout,
  goToLoja,
}) {
  if (cart.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "80px 20px" }}>
        <ShoppingCart size={52} color={COLORS.pinkLight} />
        <h2 style={{ color: COLORS.pink, marginTop: 16 }}>
          Seu carrinho está vazio
        </h2>
        <p style={{ color: COLORS.pinkMid, marginBottom: 24 }}>
          Explore nossa loja e adicione produtos que você gostar!
        </p>
        <button onClick={goToLoja} style={primaryBtnStyle}>
          Ver produtos
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 640, margin: "0 auto" }}>
      <h2 style={{ color: COLORS.pinkDark, fontSize: 22, marginBottom: 20 }}>
        Meu carrinho
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onChangeQty={changeQty}
            onRemove={removeFromCart}
          />
        ))}
      </div>

      {/* Resumo */}
      <div
        style={{
          marginTop: 24,
          padding: 20,
          background: COLORS.pinkBg,
          borderRadius: 12,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            fontWeight: 600,
            color: COLORS.pinkDeep,
          }}
        >
          <span>Total</span>
          <span>{formatBRL(cartTotal)}</span>
        </div>
        <p style={{ fontSize: 12, color: COLORS.pinkMid, margin: "6px 0 16px" }}>
          Frete calculado no checkout
        </p>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={goToLoja} style={{ ...outlineBtnStyle, flex: 1 }}>
            Continuar comprando
          </button>
          <button onClick={goToCheckout} style={{ ...primaryBtnStyle, flex: 1 }}>
            Finalizar pedido
          </button>
        </div>
      </div>
    </div>
  );
}

function CartItem({ item, onChangeQty, onRemove }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        border: `1px solid ${COLORS.pinkLight}`,
        borderRadius: 10,
        padding: 12,
        background: "#fff",
      }}
    >
      <img
        src={item.img}
        alt={item.name}
        style={{ width: 70, height: 70, objectFit: "cover", borderRadius: 8 }}
      />

      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          style={{
            margin: 0,
            fontWeight: 500,
            color: COLORS.pinkDeep,
            fontSize: 15,
          }}
        >
          {item.name}
        </p>
        <p style={{ margin: "2px 0 0", color: COLORS.pink, fontWeight: 600 }}>
          {formatBRL(item.price)}
        </p>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <button
          onClick={() => onChangeQty(item.id, -1)}
          style={iconBtnStyle}
          aria-label="Diminuir quantidade"
        >
          <Minus size={14} />
        </button>
        <span
          style={{
            minWidth: 20,
            textAlign: "center",
            fontWeight: 500,
            color: COLORS.pinkDeep,
          }}
        >
          {item.qty}
        </span>
        <button
          onClick={() => onChangeQty(item.id, 1)}
          style={iconBtnStyle}
          aria-label="Aumentar quantidade"
        >
          <Plus size={14} />
        </button>
      </div>

      <button
        onClick={() => onRemove(item.id)}
        style={{ ...iconBtnStyle, color: "#a32d2d", marginLeft: 4 }}
        aria-label="Remover item"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}
