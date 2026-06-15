import React from "react";
import { CheckCircle } from "lucide-react";
import { COLORS } from "../utils/colors";
import { primaryBtnStyle } from "../styles/shared";

export default function PedidoSucesso({ onVoltar }) {
  return (
    <div style={{ textAlign: "center", padding: "80px 20px" }}>
      <CheckCircle size={60} color={COLORS.pink} style={{ marginBottom: 16 }} />
      <h2 style={{ color: COLORS.pinkDark, fontSize: 26, marginBottom: 10 }}>
        Pedido realizado com sucesso!
      </h2>
      <p style={{ color: COLORS.pinkMid, maxWidth: 400, margin: "0 auto 24px" }}>
        Obrigado por comprar na Belieze Modas! Em breve nossa equipe entrará em
        contato para confirmar os detalhes do seu pedido.
      </p>
      <button onClick={onVoltar} style={primaryBtnStyle}>
        Voltar para a loja
      </button>
    </div>
  );
}
