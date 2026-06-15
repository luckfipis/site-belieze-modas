import React, { useState } from "react";
import { Lock } from "lucide-react";
import { COLORS } from "../utils/colors";
import { primaryBtnStyle, inputStyle } from "../styles/shared";

const ADMIN_PASSWORD = "belieze123";

export default function AdminLogin({ onSuccess }) {
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (senha === ADMIN_PASSWORD) {
      onSuccess();
    } else {
      setErro(true);
      setSenha("");
    }
  };

  return (
    <div
      style={{
        maxWidth: 360,
        margin: "80px auto",
        textAlign: "center",
        padding: "0 20px",
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          background: COLORS.pinkBg,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 16px",
        }}
      >
        <Lock size={24} color={COLORS.pink} />
      </div>

      <h2 style={{ color: COLORS.pinkDark, fontSize: 22, marginBottom: 6 }}>
        Área administrativa
      </h2>
      <p style={{ color: COLORS.pinkMid, fontSize: 14, marginBottom: 24 }}>
        Acesso restrito à proprietária da loja.
      </p>

      <form onSubmit={handleSubmit}>
        <input
          type="password"
          value={senha}
          onChange={(e) => {
            setSenha(e.target.value);
            setErro(false);
          }}
          placeholder="Senha de acesso"
          style={{
            ...inputStyle,
            border: `1px solid ${erro ? "#a32d2d" : COLORS.pinkLight}`,
            textAlign: "center",
          }}
          autoFocus
        />
        {erro && (
          <p style={{ color: "#a32d2d", fontSize: 13, margin: "-4px 0 8px" }}>
            Senha incorreta. Tente novamente.
          </p>
        )}
        <button type="submit" style={{ ...primaryBtnStyle, width: "100%" }}>
          Entrar
        </button>
      </form>
    </div>
  );
}
