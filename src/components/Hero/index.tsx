// Hero Section
import Banner from "@/assets/images/banners/hero.jpg";
import { Button } from "../Button";

export const Hero = () => {
  return (
    <div className="container">
      <section className="relative h-125 rounded-2xl mb-10">
        <img
          src={Banner}
          alt="Homen sentado com tênis da SyntaxWear"
          className="w-full h-full object-cover rounded-2xl"
        />

        <div className="absolute w-full bottom-0 rounded-2xl flex justify-end items-center text-center px-4 md:px-28 pb-42">
          <div className="flex flex-col items-center text-white w-95">
            <div className="rounded mb-2 px-0.5 py-0.5">
              
              <h2 className="text-3xl font-medium leading-normal tracking-wider mb-2">
                Krypton One
              </h2>

              <h1 className="text-2xl leading-8 tracking-widest mb-2">
                Transforme qualquer passo em presença
              </h1>

            </div>

            <div className="flex gap-3.5">

              <Button
                variant="secondary"
                size="sm"                
              >
                Ver Modelos
              </Button>

              <Button
                variant="primary"                
              >
                Comprar
              </Button>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// End of Hero Section
