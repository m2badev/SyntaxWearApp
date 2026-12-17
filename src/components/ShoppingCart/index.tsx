import IconCart from "@/assets/images/icons/icon-cart.png";
import { useState, useContext } from "react";
import { formatCurrency } from "../../utils/format-currency";
import { CartContext } from "../../contexts/CartContext";

/*
import MensTreeDasher from "@/assets/images/products/tree-dasher-2-natural-black-boyal-blue.webp";
import MensTreeRunnerNz from "@/assets/images/products/tree-runner-nz-weathered-brown.webp";
import MensWoolCruiser from "@/assets/images/products/wool-cruiser-burgundy.webp";
import MensWoolCruiserSlipOn from "@/assets/images/products/wool-cruiser-slip-on-dark-grey.webp";
import MensWoolCruiserWaterproof from "@/assets/images/products/wool-cruiser-waterproof-natural-black.webp";

const productsInCart = [
  { id: 1, name: "Tree Dasher", image: MensTreeDasher, price: 35, quantity: 1 },
  { id: 2, name: "Tree Runner", image: MensTreeRunnerNz, price: 75, quantity: 2 },
  { id: 3, name: "Wool Cruiser", image: MensWoolCruiser, price: 85, quantity: 2 },
  { id: 4, name: "Wool Cruiser SlipOn", image: MensWoolCruiserSlipOn, price: 135, quantity: 1 },
  { id: 5, name: "Wool Cruiser Waterproof", image: MensWoolCruiserWaterproof, price: 15, quantity: 2 },
  { id: 6, name: "Tree Dasher Copy", image: MensTreeDasher, price: 40, quantity: 2 },
  { id: 7, name: "Tree Runner Copy", image: MensTreeRunnerNz, price: 80, quantity: 3 },  
];
*/

export const ShoppingCart = () => {
  const [cartIsOpen, setCartIsOpen] = useState<boolean>(false);

  const { cart, removeFromCart, incrementInCart, decrementInCart } =
    useContext(CartContext);

  console.log("Itens do carrinho:", cart);

  return (
    <>
      <button
        className="relative cursor-pointer"
        onClick={() => setCartIsOpen(!cartIsOpen)}
      >
        <img src={IconCart} alt="Ícone carrinho de compras" />
        {cart.length > 0 && (
          <span className="absolute -top-3 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
            {cart.length}
          </span>
        )}
      </button>

      {/* <button
        className="cursor-pointer"
        onClick={() => setCartIsOpen(!cartIsOpen)}
      >
        <img src={IconCart} alt="Ícone carrinho de compras" />
      </button> */}

      {/* { Overlay } */}
      <div
        className={`${cartIsOpen ? "bg-black/70 visible" : "bg-transparent invisible"} fixed top-0 bottom-0 left-0 right-0`}
        onClick={() => setCartIsOpen(!cartIsOpen)}
      >
        {/* { Drawer } */}
        <div
          className={`${cartIsOpen ? "translate-x-0" : "translate-x-full"} absolute top-0 right-0 bottom-0 bg-white pt-6 transition-all duration-500 ease-in-out w-75 md:w-106`}
          onClick={(e) => e.stopPropagation()}
        >
          <header className="flex items-center justify-between px-4">
            <p className="text-2xl font-bold">
              Carrinho ({cart.length}) {/*({productsInCart.length}) */}
            </p>
            <button
              className="text-xl cursor-pointer pr-1"
              onClick={() => setCartIsOpen(!cartIsOpen)}
            >
              X
            </button>
          </header>

          {/* {productsInCart.map((product) => (   */}

          <ul className="p-4 overflow-y-auto scrollbar-hide h-[calc(100%-140px)] flex flex-col gap-2">
            {cart.map((product) => (
              <li key={product.id} className="flex flex-col gap-1 pr-2">
                <button
                  className="self-end text-xs cursor-pointer"
                  onClick={() => removeFromCart(product.id)}
                >
                  X
                </button>

                <div className="flex gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-24 h-24 md:w-32 md:h-32"
                  />

                  <div className="flex flex-col items-start">
                    <p className="mb-1 text-sm">{product.name}</p>
                    <p className="mb-1 text-sm">
                      Quantidade: {product.quantity}
                    </p>

                    <p className="mb-3.5">
                      <span className="font-bold mr-1.5">
                        {formatCurrency(product.price)}
                      </span>{" "}
                      à vista
                    </p>

                    <div className="border flex gap-6 py-1 px-3">
                      <button
                        className="cursor-pointer"
                        onClick={() => decrementInCart(product)}
                      >
                        -
                      </button>
                      <p>{product.quantity}</p>
                      <button
                        className="cursor-pointer"
                        onClick={() => incrementInCart(product)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <footer className="absolute bottom-0 w-full h-25 p-4">
            <button className="w-full h-full bg-black text-white rounded-xs cursor-pointer hover:bg-gray-800">
              Fechar pedido
            </button>
          </footer>
        </div>
      </div>
    </>
  );
};
