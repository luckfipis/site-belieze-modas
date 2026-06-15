import React, { useState } from "react";
import { Package, Edit2, Save, Trash2, Plus, LogOut, X } from "lucide-react";
import { COLORS } from "../utils/colors";
import { formatBRL } from "../utils/format";
import { primaryBtnStyle, iconBtnStyle, inputStyle, labelStyle, cardStyle } from "../styles/shared";

export default function AdminView({ products, onAdd, onUpdate, onDelete, onLogout }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [newForm, setNewForm] = useState({ name: "", price: "", stock: "", img: "" });
  const [showAddForm, setShowAddForm] = useState(false);

  const startEdit = (product) => {
    setEditingId(product.id);
    setEditForm({
      name: product.name,
      price: product.price,
      stock: product.stock,
      img: product.img,
    });
  };

  const cancelEdit = () => setEditingId(null);

  const saveEdit = () => {
    onUpdate(editingId, editForm);
    setEditingId(null);
  };

  const handleAdd = () => {
    if (!newForm.name || !newForm.price) {
      alert("Informe pelo menos nome e preço do produto.");
      return;
    }
    onAdd(newForm);
    setNewForm({ name: "", price: "", stock: "", img: "" });
    setShowAddForm(false);
  };

  const confirmDelete = (product) => {
    if (window.confirm(`Tem certeza que quer excluir "${product.name}"?`)) {
      onDelete(product.id);
    }
  };

  return (
    <div>
      {/* Cabeçalho admin */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <h2
          style={{
            color: COLORS.pink,
            fontSize: 22,
            display: "flex",
            alignItems: "center",
            gap: 8,
            margin: 0,
          }}
        >
          <Package size={20} />
          Painel administrativo
        </h2>
        <button
          onClick={onLogout}
          style={{
            ...iconBtnStyle,
            width: "auto",
            padding: "6px 14px",
            gap: 6,
            fontSize: 14,
          }}
        >
          <LogOut size={14} />
          Sair
        </button>
      </div>

      {/* Stats rápidas */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: 12,
          marginBottom: 24,
        }}
      >
        <StatCard label="Produtos" value={products.length} />
        <StatCard
          label="Itens em estoque"
          value={products.reduce((s, p) => s + p.stock, 0)}
        />
        <StatCard
          label="Esgotados"
          value={products.filter((p) => p.stock === 0).length}
          alert
        />
      </div>

      {/* Botão adicionar */}
      <div style={{ marginBottom: 16 }}>
        <button
          onClick={() => setShowAddForm((v) => !v)}
          style={{
            ...primaryBtnStyle,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          {showAddForm ? (
            <>
              <X size={15} /> Cancelar
            </>
          ) : (
            <>
              <Plus size={15} /> Adicionar produto
            </>
          )}
        </button>
      </div>

      {/* Formulário novo produto */}
      {showAddForm && (
        <div style={{ ...cardStyle, marginBottom: 24 }}>
          <h3 style={{ margin: "0 0 12px", color: COLORS.pinkDark, fontSize: 15 }}>
            Novo produto
          </h3>
          <ProductForm form={newForm} setForm={setNewForm} />
          <button
            onClick={handleAdd}
            style={{ ...primaryBtnStyle, marginTop: 8 }}
          >
            Salvar produto
          </button>
        </div>
      )}

      {/* Lista de produtos */}
      <h3 style={{ fontSize: 15, color: COLORS.pinkDark, marginBottom: 12 }}>
        Produtos cadastrados ({products.length})
      </h3>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {products.map((product) =>
          editingId === product.id ? (
            /* Modo edição */
            <div key={product.id} style={{ ...cardStyle, background: COLORS.pinkBg }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 12,
                }}
              >
                <span style={{ fontWeight: 500, color: COLORS.pinkDark }}>
                  Editando produto #{product.id}
                </span>
                <button onClick={cancelEdit} style={iconBtnStyle}>
                  <X size={14} />
                </button>
              </div>
              <ProductForm form={editForm} setForm={setEditForm} />
              <button
                onClick={saveEdit}
                style={{
                  ...primaryBtnStyle,
                  marginTop: 8,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <Save size={14} /> Salvar alterações
              </button>
            </div>
          ) : (
            /* Modo visualização */
            <div
              key={product.id}
              style={{
                ...cardStyle,
                display: "flex",
                alignItems: "center",
                gap: 14,
                flexWrap: "wrap",
              }}
            >
              <img
                src={product.img}
                alt={product.name}
                style={{
                  width: 60,
                  height: 60,
                  objectFit: "cover",
                  borderRadius: 8,
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1, minWidth: 120 }}>
                <p
                  style={{
                    margin: 0,
                    fontWeight: 500,
                    color: COLORS.pinkDeep,
                    fontSize: 15,
                  }}
                >
                  {product.name}
                </p>
                <p style={{ margin: "3px 0 0", fontSize: 13, color: COLORS.pinkMid }}>
                  {formatBRL(product.price)} ·{" "}
                  <span
                    style={{
                      color: product.stock === 0 ? "#a32d2d" : COLORS.pinkMid,
                    }}
                  >
                    {product.stock} em estoque
                  </span>
                </p>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  onClick={() => startEdit(product)}
                  style={{
                    ...iconBtnStyle,
                    width: "auto",
                    padding: "6px 12px",
                    gap: 6,
                    fontSize: 13,
                  }}
                >
                  <Edit2 size={13} /> Editar
                </button>
                <button
                  onClick={() => confirmDelete(product)}
                  style={{ ...iconBtnStyle, color: "#a32d2d" }}
                  aria-label="Excluir produto"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}

function ProductForm({ form, setForm }) {
  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
        gap: 8,
      }}
    >
      <div style={{ gridColumn: "1 / -1" }}>
        <label style={labelStyle}>Nome do produto *</label>
        <input
          style={inputStyle}
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          placeholder="Ex: Vestido Floral"
        />
      </div>
      <div>
        <label style={labelStyle}>Preço (R$) *</label>
        <input
          type="number"
          step="0.01"
          min="0"
          style={inputStyle}
          value={form.price}
          onChange={(e) => update("price", e.target.value)}
          placeholder="0,00"
        />
      </div>
      <div>
        <label style={labelStyle}>Estoque</label>
        <input
          type="number"
          min="0"
          style={inputStyle}
          value={form.stock}
          onChange={(e) => update("stock", e.target.value)}
          placeholder="0"
        />
      </div>
      <div style={{ gridColumn: "1 / -1" }}>
        <label style={labelStyle}>URL da imagem</label>
        <input
          style={inputStyle}
          value={form.img}
          onChange={(e) => update("img", e.target.value)}
          placeholder="https://..."
        />
      </div>
    </div>
  );
}

function StatCard({ label, value, alert }) {
  return (
    <div
      style={{
        background: alert && value > 0 ? "#FCEBEB" : COLORS.pinkBg,
        borderRadius: 10,
        padding: "14px 16px",
      }}
    >
      <p
        style={{
          margin: 0,
          fontSize: 12,
          color: alert && value > 0 ? "#a32d2d" : COLORS.pinkMid,
          fontWeight: 500,
        }}
      >
        {label}
      </p>
      <p
        style={{
          margin: "4px 0 0",
          fontSize: 26,
          fontWeight: 600,
          color: alert && value > 0 ? "#a32d2d" : COLORS.pinkDark,
        }}
      >
        {value}
      </p>
    </div>
  );
}
