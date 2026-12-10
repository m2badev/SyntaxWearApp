import { createFileRoute } from "@tanstack/react-router";

import { Hero } from '../../components/Hero';
import { Categories } from '../../components/Categories';
import { Gallery } from '../../components/Gallery';

// import App from "../App";

// Define a rota inicial "/"; o componente da página é o App.
export const Route = createFileRoute("/_app/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (    
    
    <main className="py-2">

      <Hero />
      <Categories />
      <Gallery />

    </main>    
   
  );
}

// Route: "/"
// End of src/pages/index.tsx
