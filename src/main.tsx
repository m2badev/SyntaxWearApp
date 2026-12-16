import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "./router";
import { CartProvider } from "./contexts/CartProvider";
import "./styles/globals.css";

// Ponto de entrada: monta o React e entrega a navegação ao RouterProvider.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </StrictMode>
);
