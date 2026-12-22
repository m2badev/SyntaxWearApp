//
import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductList } from "../../../../components/ProductList";
import { products } from "../../../../mocks/products";

export const Route = createFileRoute("/_app/products/category/$category")({
  component: RouteComponent,  
  head: ({ params }) => {
    const categoryName =
      params.category.charAt(0).toUpperCase() + params.category.slice(1);

    const filteredProduct = products.find(
      (product) =>
        product.category.name.toLowerCase() === params.category.toLowerCase(),
    );

    const title = filteredProduct
      ? `${categoryName} - Produtos - SyntaxWear`
      : "Categoria não encontrada - SyntaxWear";

    return { meta: [{ title }] };
  },
});

function RouteComponent() {
  const { category } = Route.useParams();

  const filteredProducts = products.filter(
    (product) =>
      (product.category?.name ?? "").toLowerCase() === category.toLowerCase(),
  );

  return (
    <section className="container pt-44 md:pt-54 pb-10 md:px-10 mb-10 text-black min-h-[80vh] flex flex-col items-center justify-center">
      <h1 className=" text-3xl text-center mb-3">{category.charAt(0).toUpperCase() + category.slice(1)} - Lista de Produtos.</h1>

      <h2 className="text-center mb-10 p-4">
        Conforto expecional para suas aventuras do dia-a-dia
      </h2>

      {filteredProducts.length === 0 ? (
        <>
          <p className="text-center">
            Nenhum produto encontrado para esta categoria.
          </p>
          <Link
            to="/products"
            className="text-accent hover:text-accent-hover underline"
          >
            Voltar para produtos
          </Link>
        </>
      ) : (
        <ProductList products={filteredProducts} />
      )}
    </section>
  );
}
