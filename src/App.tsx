//
// SyntaxWearApp App.tsx by M2BAdev Soluzioni
//

import { RouterProvider, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { CartProvider } from "./contexts/CartProvider";

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// Conteúdo visual da loja; a rota "/" monta este componente.
function App() {
  return (
    <>
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
    </>
  );
}

export default App;
// End of SyntaxWearApp App.tsx
