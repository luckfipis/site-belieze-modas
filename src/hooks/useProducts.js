import { useState, useEffect } from "react";
import { initialProducts } from "../data/products";

const STORAGE_KEY = "belieze_products";

export function useProducts() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialProducts;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  const addProduct = (product) => {
    const id = Math.max(0, ...products.map((p) => p.id)) + 1;
    const newProduct = {
      id,
      name: product.name,
      price: parseFloat(product.price) || 0,
      stock: parseInt(product.stock) || 0,
      img:
        product.img ||
        `https://placehold.co/400x500/F4C0D1/72243E?text=${encodeURIComponent(product.name)}`,
    };
    setProducts((prev) => [...prev, newProduct]);
  };

  const updateProduct = (id, data) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              name: data.name,
              price: parseFloat(data.price) || 0,
              stock: parseInt(data.stock) || 0,
              img: data.img || p.img,
            }
          : p
      )
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const decreaseStock = (cartItems) => {
    setProducts((prev) =>
      prev.map((p) => {
        const item = cartItems.find((i) => i.id === p.id);
        return item ? { ...p, stock: p.stock - item.qty } : p;
      })
    );
  };

  return { products, addProduct, updateProduct, deleteProduct, decreaseStock };
}
