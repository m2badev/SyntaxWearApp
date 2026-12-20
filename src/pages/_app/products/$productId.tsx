//
import { useContext } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { products } from "../../../mocks/products";
import { Link } from "@tanstack/react-router";
import { formatCurrency } from "../../../utils/format-currency";
import { CartContext } from "../../../contexts/CartContext";
import { CEPForm } from "../../../components/CEPForm";

export const Route = createFileRoute("/_app/products/$productId")({
  component: RouteComponent,
});

function RouteComponent() {
  const { addToCart } = useContext(CartContext);

  const { productId } = Route.useParams();

  const filteredProduct = products.find(
    (product) => product.id === Number(productId),
  );


  if(!filteredProduct) return; // Cláusula de guarda. Se não existir algum produto, nada aparece

  const originalPrice = filteredProduct?.price ?? 0;
  const discountPrice = originalPrice * 0.9;
  const inInstallmentsPrice = (originalPrice + originalPrice * 0.015) / 4;

  return (
    <>
      <section className="container bg-surface mb-6 pt-32 pb-4 md:pt-32 md:px-4">
        <nav className="text-black text-sm mb-8 ml-6">
          <Link to="/">Home</Link> / <Link to="/products">Produto</Link> /{" "}
          <span className="font-semibold">{filteredProduct?.name}</span>
        </nav>

        <div className="flex flex-col justify-center gap-4 md:flex-row md:pt-6 md:px-2">
          <img
            src={filteredProduct?.image}
            alt="{filteredProduct?.image}"
            className="w-125 bg-white rounded-2xl"
          />
          <div className="text-black">
            <h1 className="text-4xl font-bold mb-1">{filteredProduct?.name}</h1>

            <p className="text=2xl font-normal mb-2">
              Cor: {filteredProduct?.color}
            </p>

            <p className="font-normal mb-2">
              Preço: {formatCurrency(originalPrice)}
            </p>

            <p className="text-2xl font-bold mb-2">
              Economize 10% no Pix: {formatCurrency(discountPrice)}
            </p>
            <p className="text-2xl font-normal mb-2">
              Ou em <span className="text-[#38373A] font-semibold">4x</span> de{" "}
              <span className="text-[#38373A] font-semibold">
                {formatCurrency(inInstallmentsPrice)}
              </span>
            </p>

            <p className="w-75 text-justify text-1xl font-normal mb-2">
              {filteredProduct?.description}
            </p>

            <div className="mb-2">
              <p className="text-sm font-normal mb-2">
                Calcule o Prazo de Entrega:
              </p>

              <div className="w-full">

                {/* <form className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Insira seu CEP"
                    className="border border-[#c0c0c0] rounded-md p-1 px-6"
                  />

                  <button className="bg-black text-white py-2 px-9 rounded-md cursor-pointer hover:bg-gray-600">
                    Calcular
                  </button>
                </form> */}

                
                <CEPForm />
                {/*
                
                
                
                
                */}

              </div>
            </div>

            <button
              className="bg-black text-white py-2 px-4 rounded-md cursor-pointer w-full hover:bg-gray-700"
              onClick={() => addToCart(filteredProduct)}
            >
              Adicionar ao Carrinho
            </button>

          </div>
          
        </div>

        
      </section>
    </>
  );
}

//
