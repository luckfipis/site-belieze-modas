import React, { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LojaView from "./components/LojaView";
import CarrinhoView from "./components/CarrinhoView";
import CheckoutView from "./components/CheckoutView";
import AdminView from "./components/AdminView";
import AdminLogin from "./components/AdminLogin";
import PedidoSucesso from "./components/PedidoSucesso";
import { useCart } from "./hooks/useCart";
import { useProducts } from "./hooks/useProducts";

// ─── Configuração dos acessos secretos ───────────────────────────
const SECRET_PATH = "/admin-belieze";      // URL secreta
const SECRET_KEYS = ["b", "z", "z"];       // Atalho: B → Z → Z (rápido)
// ─────────────────────────────────────────────────────────────────

export default function App() {
  const [view, setView] = useState("loja");
  const [adminLogado, setAdminLogado] = useState(false);

  const { products, addProduct, updateProduct, deleteProduct, decreaseStock } =
    useProducts();

  const { cart, cartTotal, cartCount, addToCart, changeQty, removeFromCart, clearCart } =
    useCart(products);

  // ── 1. URL secreta ──────────────────────────────────────────────
  useEffect(() => {
    if (window.location.pathname === SECRET_PATH) {
      setView("admin");
      // Limpa a URL para não aparecer no histórico visível
      window.history.replaceState({}, "", "/");
    }
  }, []);

  // ── 2. Atalho de teclado secreto (B → Z → Z) ───────────────────
  useEffect(() => {
    const pressed = [];
    const TIMEOUT = 1500; // ms para resetar a sequência
    let timer = null;

    const handleKey = (e) => {
      pressed.push(e.key.toLowerCase());

      // Mantém só os últimos N caracteres da sequência
      if (pressed.length > SECRET_KEYS.length) pressed.shift();

      clearTimeout(timer);
      timer = setTimeout(() => pressed.splice(0), TIMEOUT);

      if (pressed.join("") === SECRET_KEYS.join("")) {
        pressed.splice(0);
        setView("admin");
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      clearTimeout(timer);
    };
  }, []);

  const handleFinalizar = () => {
    decreaseStock(cart);
    clearCart();
    setView("sucesso");
  };

  const handleAdminLogout = () => {
    setAdminLogado(false);
    setView("loja");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fff",
        fontFamily: "system-ui, -apple-system, sans-serif",
        color: "#4B1528",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header view={view} setView={setView} cartCount={cartCount} />

      <main
        style={{
          flex: 1,
          maxWidth: 1100,
          width: "100%",
          margin: "0 auto",
          padding: "28px 20px",
          boxSizing: "border-box",
        }}
      >
        {view === "loja" && (
          <LojaView products={products} addToCart={addToCart} />
        )}

        {view === "carrinho" && (
          <CarrinhoView
            cart={cart}
            cartTotal={cartTotal}
            changeQty={changeQty}
            removeFromCart={removeFromCart}
            goToCheckout={() => setView("checkout")}
            goToLoja={() => setView("loja")}
          />
        )}

        {view === "checkout" && (
          <CheckoutView
            cart={cart}
            cartTotal={cartTotal}
            onFinalizar={handleFinalizar}
            onVoltar={() => setView("carrinho")}
          />
        )}

        {view === "sucesso" && (
          <PedidoSucesso onVoltar={() => setView("loja")} />
        )}

        {view === "admin" && !adminLogado && (
          <AdminLogin onSuccess={() => setAdminLogado(true)} />
        )}

        {view === "admin" && adminLogado && (
          <AdminView
            products={products}
            onAdd={addProduct}
            onUpdate={updateProduct}
            onDelete={deleteProduct}
            onLogout={handleAdminLogout}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
