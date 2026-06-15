# 🌸 Belieze Modas — E-commerce

Site de vendas oficial da **Belieze Modas**, desenvolvido em React + Vite. Inclui vitrine de produtos, carrinho de compras, checkout e painel administrativo com acesso secreto.

---

## ✨ Funcionalidades

- 🛍️ **Loja** — vitrine de produtos com estoque em tempo real
- 🛒 **Carrinho** — adicionar, remover e ajustar quantidades
- 📦 **Checkout** — formulário de entrega com Pix, cartão ou boleto
- 🔐 **Painel admin oculto** — gerenciar produtos, preços e estoque
- 💾 **Persistência local** — produtos salvos no navegador (localStorage)

---

## 🚀 Como rodar localmente

**Pré-requisitos:** Node.js 18+ instalado

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/belieze-loja.git
cd belieze-loja

# 2. Instale as dependências
npm install

# 3. Rode em modo desenvolvimento
npm run dev
```

Acesse em: `http://localhost:5173`

```bash
# Gerar build de produção
npm run build

# Pré-visualizar o build
npm run preview
```

---

## 🗂️ Estrutura do projeto

```
src/
├── components/
│   ├── Header.jsx          # Cabeçalho e navegação
│   ├── Footer.jsx          # Rodapé com redes sociais
│   ├── LojaView.jsx        # Página principal com produtos
│   ├── ProductCard.jsx     # Card individual de produto
│   ├── CarrinhoView.jsx    # Carrinho de compras
│   ├── CheckoutView.jsx    # Formulário de finalização
│   ├── AdminLogin.jsx      # Login do painel admin
│   ├── AdminView.jsx       # Painel de gestão de produtos
│   └── PedidoSucesso.jsx   # Confirmação de pedido
├── hooks/
│   ├── useCart.js          # Lógica completa do carrinho
│   └── useProducts.js      # CRUD de produtos + localStorage
├── data/
│   └── products.js         # Produtos iniciais de exemplo
├── utils/
│   ├── colors.js           # Paleta de cores da marca
│   └── format.js           # Formatação de moeda (R$)
├── styles/
│   └── shared.js           # Estilos reutilizáveis
├── App.jsx                 # Roteamento entre views
└── main.jsx                # Entry point
```

---

## 🔐 Acesso ao painel administrativo

O painel admin é **oculto** — não aparece no menu do site. Há dois métodos de acesso:

| Método | Como usar |
|--------|-----------|
| URL secreta | Acesse `seusite.com/admin-belieze` no navegador |
| Atalho de teclado | Pressione **B → Z → Z** rapidamente em qualquer página |

Após acessar, será solicitada a senha. A senha padrão está em:

```
src/components/AdminLogin.jsx → constante ADMIN_PASSWORD
```

> ⚠️ **Importante:** troque a senha antes de publicar o site.

No painel admin é possível:
- Adicionar novos produtos
- Editar nome, preço, estoque e imagem
- Excluir produtos
- Ver alertas de estoque baixo

---

## 🌐 Deploy na Vercel (gratuito)

A forma mais rápida de publicar:

1. Crie uma conta em [vercel.com](https://vercel.com)
2. Conecte seu repositório do GitHub
3. Clique em **Deploy** — a Vercel detecta o Vite automaticamente

Pronto, o site fica no ar em menos de 2 minutos.

---

## 🛠️ Próximos passos

- [ ] Substituir imagens de exemplo pelas fotos reais dos produtos
- [ ] Integrar pagamento real com [Mercado Pago](https://www.mercadopago.com.br/developers) (Pix, cartão, boleto)
- [ ] Substituir localStorage por banco de dados ([Firebase](https://firebase.google.com) ou [Supabase](https://supabase.com))
- [ ] Adicionar página de detalhes do produto
- [ ] Sistema de pedidos com histórico

---

## 🧰 Tecnologias

| Tecnologia | Uso |
|------------|-----|
| [React 18](https://react.dev) | Interface |
| [Vite](https://vitejs.dev) | Build e dev server |
| [Lucide React](https://lucide.dev) | Ícones |
| localStorage | Persistência dos produtos |

---

## 📱 Redes sociais

- Instagram: [@belieze_modas](https://instagram.com/belieze_modas)
- Facebook: [/beliezemodas](https://facebook.com/beliezemodas)

---

<p align="center">Feito com 💗 para a Belieze Modas</p>
