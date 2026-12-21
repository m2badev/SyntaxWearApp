// Hero Section
import Banner from "@/assets/images/banners/hero.jpg";
import { Button } from "../Button";
import { Overlay } from "../Overlay";
import { useRouter } from "@tanstack/react-router";
//import { Link } from "@tanstack/react-router";

export const Hero = () => {
  const router = useRouter();

  return (
    <div className="container">
      <section className="relative h-125 rounded-2xl mb-10">
        <img
          src={Banner}
          alt="Homen sentado com tênis da SyntaxWear"
          className="w-full h-full object-cover rounded-2xl"
        />

        <Overlay
          title="Krypton One"
          subtitle="Transforme qualquer passo em presença"
          className="bottom-0 px-6 pb-24 justify-end md:px-24 md:items-end"
        >
          <Button
            variant="secondary"
            onClick={() => router.navigate({ to: "/products" })}
          >
            Ver Modelos
          </Button>

          <Button
            variant="primary"
            onClick={() => router.navigate({ to: "/products" })}
          >
            Comprar
          </Button>
        </Overlay>
      </section>
    </div>
  );
};

// End of Hero Section
