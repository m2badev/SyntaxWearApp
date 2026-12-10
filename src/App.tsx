//
// SyntaxWearApp App.tsx by M2BAdev Soluzioni
//

import { RouterProvider, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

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
      <RouterProvider router={router} />
    </>
  );
}

export default App;
// End of SyntaxWearApp App.tsx
