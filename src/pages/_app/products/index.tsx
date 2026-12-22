import { createFileRoute } from "@tanstack/react-router";
import { ProductList } from "../../../components/ProductList";
import { products } from "../../../mocks/products";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/products/")({
  component: RouteComponent,
  head: () => ({
    meta: [
      { title: 'Produtos SyntaxWear.'}
    ]
  })
});

function RouteComponent() {
  return (
    <>
      <section className="container pt-32 pb-4 text-black md:pt-32 md:px-2">
        <h2 className="text-center text-4xl text-bold underline mb-3">
          Lista de Produtos
        </h2>
        <h3 className="text-center text-2xl mb-8">
          Conforto expecional para suas aventuras do dia a dia.
        </h3>

        {products.length === 0 ? (
          <>
            <p className="text-center">Nenhum produto encontrado.</p>
            <Link
              to="/products"
              className="text-accent hover:text-accent-hover underline"
            >
              Voltar para produtos
            </Link>
          </>
        ) : (
          <ProductList products={products} />
        )}
      </section>
    </>
  );
}
