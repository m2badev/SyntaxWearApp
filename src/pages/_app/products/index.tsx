import { createFileRoute } from "@tanstack/react-router";
import { ProductList } from "../../../components/ProductList";
import { products } from "../../../mocks/products";

export const Route = createFileRoute("/_app/products/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <div className="container pt-32 pb-4 text-black bg-surface md:pt-32 md:px-2">
        <h2 className="text-center text-4xl text-bold underline mb-3">Lista de Produtos</h2>
        <h3 className="text-center text-2xl mb-8">
          Conforto expecional para suas aventuras do dia a dia
        </h3>
        <ProductList products={products} />
        
      </div>
    </>
  );
}
