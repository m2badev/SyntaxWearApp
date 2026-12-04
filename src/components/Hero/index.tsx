// Hero Section
import Banner from "@/assets/images/banners/hero.jpg";

export const Hero = () => {
  return (
    <div className="container">
      <section className="relative h-125 rounded-2xl mb-10">
        <img
          src={Banner}
          alt="Homen sentado com tênis da SyntaxWear"
          className="w-full h-full object-cover rounded-2xl"
        />

        <div className="absolute w-full bottom-0 rounded-2xl flex justify-end items-center text-center px-6 md:px-24 pb-32">
          <div className="flex flex-col items-center text-white w-95">
            <h2 className="text-3xl font-medium leading-normal tracking-wider mb-2.5">
              Krypton One
            </h2>
            <h1 className="text-2xl leading-0 tracking-widest mb-10">
              Transforme qualquer passo em presença
            </h1>

            <div className="flex gap-3.5">
              <button>Ver Modelos</button>
              <button>Comprar</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// End of Hero Section
