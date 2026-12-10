import * as React from "react";
import { createRootRoute } from "@tanstack/react-router";
import { Outlet } from "@tanstack/react-router";

// Rota raiz: Outlet renderiza aqui a rota filha correspondente à URL.
export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <React.Fragment>      
      <Outlet />
    </React.Fragment>
  );
}
