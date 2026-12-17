import { useState } from "react";
import { useEffect } from "react";
import type { Product } from "../interfaces/product";
import { CartContext } from "./CartContext";

interface CartProviderProps {
  children: React.ReactNode;
}
export interface ProductCart extends Product {
  quantity: number;
}

const localStorageKey = "@SyntaWear:cart"

export const CartProvider = ({ children }: CartProviderProps) => {
  const [cart, setCart] = useState<ProductCart[]>(() => {
    const cartFromLocalStorage = localStorage.getItem(localStorageKey);    
    return cartFromLocalStorage !== null ? JSON.parse(cartFromLocalStorage) : [];
  });

  
  useEffect(() => {    
    localStorage.setItem(localStorageKey, JSON.stringify(cart))
  }, [cart])

  

  // - adiciona um produto ao carrinho
  function addToCart(product: Product): void {
    const productExistsInCart = cart.find(
      (itemIncart) => itemIncart.id === product.id
    );

    let newCart;

    if (productExistsInCart) {
      newCart = cart.map((itemInCart) =>
        itemInCart.id === product.id
          ? { ...itemInCart, quantity: itemInCart.quantity + 1 }
          : itemInCart
      );
    } else {
      newCart = [...cart, { ...product, quantity: 1 }];
    }

    setCart(newCart);
  }

  // - remove um produto do carrinho
  function removeFromCart(productId: number): void {
    setCart(cart.filter((itemInCart) => itemInCart.id !== productId));
  }

  // - incrementa a quantidade de um produto
  function incrementInCart(product: ProductCart): void {
    updateProductQuantity(product, product.quantity + 1);
  }
  
  // - decrementa a quantidade de um produto
  function decrementInCart(product: ProductCart): void {
    updateProductQuantity(product, product.quantity - 1);
  }

  // - atualiza (para mais ou para menos) a quantidade de um produto nas duas funções anteriores
  function updateProductQuantity(
    product: ProductCart,
    newQuantity: number
  ): void {
    if (newQuantity <= 0) return;

    const productExistsInCart = cart.find(
      (itemIncart) => itemIncart.id === product.id
    );

    if (!productExistsInCart) return;

    const newCart = cart.map((itemInCart) =>
      itemInCart.id === product.id
        ? { ...itemInCart, quantity: newQuantity }
        : itemInCart
    );

    setCart(newCart);
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        incrementInCart,
        decrementInCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};