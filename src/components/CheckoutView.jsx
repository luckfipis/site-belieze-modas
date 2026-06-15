import React, { useState } from "react";
import { COLORS } from "../utils/colors";
import { formatBRL } from "../utils/format";
import { primaryBtnStyle, outlineBtnStyle, inputStyle, labelStyle } from "../styles/shared";

export default function CheckoutView({
  cart,
  cartTotal,
  onFinalizar,
  onVoltar,
}) {
  const [form, setForm] = useState({
    nome: "",
    telefone: "",
    endereco: "",
    cidade: "",
    cep: "",
    pagamento: "pix",
  });

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nome || !form.endereco || !form.cidade) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }
    onFinalizar(form);
  };

  return (
    <div
      style={{
        maxWidth: 540,
        margin: "0 auto",
      }}
    >
      <h2 style={{ color: COLORS.pinkDark, fontSize: 22, marginBottom: 24 }}>
        Finalizar pedido
      </h2>

      <form onSubmit={handleSubmit}>
        {/* Dados pessoais */}
        <SectionTitle>Dados pessoais</SectionTitle>
        <label style={labelStyle}>
          Nome completo <Required />
        </label>
        <input
          type="text"
          value={form.nome}
          onChange={(e) => update("nome", e.target.value)}
          style={inputStyle}
          placeholder="Seu nome completo"
          required
        />

        <label style={labelStyle}>Telefone / WhatsApp</label>
        <input
          type="tel"
          value={form.telefone}
          onChange={(e) => update("telefone", e.target.value)}
          style={inputStyle}
          placeholder="(11) 99999-9999"
        />

        {/* Endereço */}
        <SectionTitle style={{ marginTop: 20 }}>Endereço de entrega</SectionTitle>
        <label style={labelStyle}>
          Endereço completo <Required />
        </label>
        <input
          type="text"
          value={form.endereco}
          onChange={(e) => update("endereco", e.target.value)}
          style={inputStyle}
          placeholder="Rua, número, complemento"
          required
        />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div>
            <label style={labelStyle}>
              Cidade <Required />
            </label>
            <input
              type="text"
              value={form.cidade}
              onChange={(e) => update("cidade", e.target.value)}
              style={inputStyle}
              required
            />
          </div>
          <div>
            <label style={labelStyle}>CEP</label>
            <input
              type="text"
              value={form.cep}
              onChange={(e) => update("cep", e.target.value)}
              style={inputStyle}
              placeholder="00000-000"
            />
          </div>
        </div>

        {/* Pagamento */}
        <SectionTitle style={{ marginTop: 20 }}>Forma de pagamento</SectionTitle>
        <select
          value={form.pagamento}
          onChange={(e) => update("pagamento", e.target.value)}
          style={inputStyle}
        >
          <option value="pix">Pix</option>
          <option value="cartao">Cartão de crédito</option>
          <option value="boleto">Boleto bancário</option>
        </select>

        {/* Resumo */}
        <div
          style={{
            marginTop: 20,
            padding: 16,
            background: COLORS.pinkBg,
            borderRadius: 10,
          }}
        >
          <p style={{ margin: "0 0 8px", fontSize: 14, color: COLORS.pinkMid }}>
            Resumo do pedido ({cart.length}{" "}
            {cart.length === 1 ? "item" : "itens"})
          </p>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 14,
                color: COLORS.pinkDeep,
                marginBottom: 4,
              }}
            >
              <span>
                {item.name} × {item.qty}
              </span>
              <span>{formatBRL(item.price * item.qty)}</span>
            </div>
          ))}
          <div
            style={{
              borderTop: `1px solid ${COLORS.pinkLight}`,
              marginTop: 10,
              paddingTop: 10,
              display: "flex",
              justifyContent: "space-between",
              fontWeight: 600,
              fontSize: 17,
              color: COLORS.pinkDark,
            }}
          >
            <span>Total</span>
            <span>{formatBRL(cartTotal)}</span>
          </div>
        </div>

        <p style={{ fontSize: 12, color: COLORS.pinkMid, marginTop: 8 }}>
          * Pagamento simulado. Para cobrar de verdade, integre Mercado Pago ou Pagar.me.
        </p>

        <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
          <button type="button" onClick={onVoltar} style={{ ...outlineBtnStyle, flex: 1 }}>
            Voltar
          </button>
          <button type="submit" style={{ ...primaryBtnStyle, flex: 2 }}>
            Confirmar pedido
          </button>
        </div>
      </form>
    </div>
  );
}

function SectionTitle({ children, style }) {
  return (
    <h3
      style={{
        margin: "0 0 4px",
        fontSize: 15,
        fontWeight: 600,
        color: COLORS.pink,
        borderBottom: `1px solid ${COLORS.pinkLight}`,
        paddingBottom: 6,
        ...style,
      }}
    >
      {children}
    </h3>
  );
}

function Required() {
  return <span style={{ color: COLORS.pink }}>*</span>;
}
