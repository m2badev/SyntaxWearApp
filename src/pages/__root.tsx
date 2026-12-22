//
import * as React from "react";
import { createRootRoute } from "@tanstack/react-router";
import { HeadContent, Outlet } from "@tanstack/react-router";

// Rota raiz: Outlet renderiza aqui a rota filha correspondente à URL.
export const Route = createRootRoute({
  component: RootComponent,
  head: () => ({
    meta: [
      { title: 'SyntaxWear - Inicio - (by M2BAdev)'}
    ]
  })
});

function RootComponent() {
  return (
    <React.Fragment>
      <HeadContent />
      <Outlet />
    </React.Fragment>
  );
}
