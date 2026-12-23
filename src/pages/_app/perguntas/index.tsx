import { createFileRoute, Link } from "@tanstack/react-router";
import bannerGaleria from "@/assets/images/galeria/galeria-modelo.jpg";

export const Route = createFileRoute("/_app/perguntas/")({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: "Perguntas Frequentes - SyntaxWear" }],
  }),
});

/* */

function RouteComponent() {
  return (
    <section className="container mt-4 min-h-[calc(60svh-36px)] flex items-center px-4 py-12 md:mt-12 md:px-6 lg:px-8">
      <div className="hidden lg:flex lg:h-full lg:items-center lg:justify-center lg:overflow-hidden rounded-3xl">
        <img
          src={bannerGaleria}
          alt="Mulher Jovem com tênis da marca"
          className="size-full object-cover"
        />
      </div>

      <div className="text-black px-8 py-6 lg:px-4 flex flex-col justify-center">
        <h3 className="text-4xl lg:text-4xl font-medium text-text mb-8">
          Perguntas Frequentes:
        </h3>

        <p className="text-text-secondary text-lg leading-relaxed mb-5">
          A seguir uma lista de perguntas frequentes, para que você tire todas
          as dúvidas sobre nossos produtos e procedimentos de venda, e envio.
        </p>
        <p className="text-text text-lg leading-relaxed mb-5">
          Qual é a materia prima básica que é feito os tênis?
        </p>
        <p className="text-text-secondary text-lg leading-relaxed mb-5">
          Nossos tênis são feitos com material sintético de alta proteção, e
          também de couro natural.
        </p>
        <br></br>
        <p className="text-text text-lg leading-relaxed mb-5">
          Qual é a pergunta frequente 4?
        </p>
        <p className="text-text-secondary text-lg leading-relaxed mb-5">
          Esta é a resposta da pergunta frequente 4, que pode ser desse tamanho.
        </p>
        <br></br>
        <p className="text-text text-lg leading-relaxed mb-5">
          Qual é a pergunta frequente 5?
        </p>
        <p className="text-text-secondary text-lg leading-relaxed mb-5">
          Esta é a resposta da pergunta frequente 5.
        </p>
        <br></br>
        <p className="text-text text-lg leading-relaxed mb-5">
          Qual é a pergunta frequente 6?
        </p>
        <p className="text-text-secondary text-lg leading-relaxed mb-5">
          Esta é a resposta da pergunta frequente 6.
        </p>
        <br></br>
        <p className="text-text text-lg leading-relaxed mb-5">
          Qual é a pergunta frequente 7?
        </p>
        <p className="text-text-secondary text-lg leading-relaxed mb-5">
          Esta é a resposta da pergunta frequente 8.
        </p>
        <br></br>
        <p className="text-text text-lg leading-relaxed mb-5">
          Qual é a pergunta frequente 9?
        </p>
        <p className="text-text-secondary text-lg leading-relaxed mb-5">
          Esta é a resposta da pergunta frequente 9.
        </p>
        <br></br>
        <p className="text-text text-lg leading-relaxed mb-5">
          Qual é a pergunta frequente 10?
        </p>
        <p className="text-text-secondary text-lg leading-relaxed mb-5">
          Esta é a resposta da pergunta frequente 10.
        </p>
        <br></br>
        <Link
          to="/about"
          className="self-start inline-block text-xs font-bold text-text uppercase border-b-2 tracking-[2.5px] hover:text-accent transition-colors duration-500"
        >
          Saiba mais sobre nós.
        </Link>
        <br></br>
        <Link
          to="/our-stores"
          className="self-start inline-block text-xs font-bold text-text uppercase border-b-2 tracking-[2.5px] hover:text-accent transition-colors duration-500"
        >
          Saiba mais sobre nossas lojas.
        </Link>
      </div>
    </section>
  );
}
/**/
/*
function RouteComponent() {
  return (
    <section className="relative flex min-h-screen flex-col md:flex-row">
      <div className="relative h-[55svh] w-full overflow-hidden bg-[#e0cbb1] md:absolute md:left-0 md:top-0 md:h-screen md:w-1/2">
        <img
          src={bannerGaleria}
          alt="Mulher jovem com tênis da marca"
          className="size-full object-contain object-center"
        />
      </div>

      <div className="relative z-10 ml-auto flex h-full w-full flex-col justify-center px-8 py-12 md:w-1/2 md:px-16">
        <h3 className="text-4xl lg:text-4xl font-medium text-text mb-8">
          Perguntas Frequentes:
        </h3>

        <p className="text-text-secondary text-lg leading-relaxed mb-5">
          A seguir uma lista de perguntas frequentes, para que você tire todas
          as dúvidas sobre nossos produtos e procedimentos de venda, e envio.
        </p>
        <p className="text-text text-lg leading-relaxed mb-5">
          Qual é a materia prima básica que é feito os tênis?
        </p>
        <p className="text-text-secondary text-lg leading-relaxed mb-5">
          Nossos tênis são feitos com material sintético de alta proteção, e
          também de couro natural.
        </p>
        <br></br>
        <Link
          to="/about"
          className="self-start inline-block text-xs font-bold text-text uppercase border-b-2 tracking-[2.5px] hover:text-accent transition-colors duration-500"
        >
          Saiba mais sobre nós.
        </Link>
        <br></br>
        <Link
          to="/our-stores"
          className="self-start inline-block text-xs font-bold text-text uppercase border-b-2 tracking-[2.5px] hover:text-accent transition-colors duration-500"
        >
          Saiba mais sobre nossas lojas.
        </Link>
      </div>
    </section>
  );
}
*/

/*
function RouteComponent() {
  return (
   <section className="grid min-h-screen grid-cols-1 md:grid-cols-2">
  <div className="h-[55svh] overflow-hidden bg-[#e0cbb1] md:h-screen">
    <img
      src={bannerGaleria}
      alt="Mulher jovem com tênis da marca"
      className="size-full object-contain object-center"
    />
  </div>

      <div className="text-black px-8 py-16 lg:px-12 md:w-1/2 h-full flex flex-col justify-center">
        <h3 className="text-4xl lg:text-4xl font-medium text-text mb-8">Perguntas Frequentes:</h3>

       <p className="text-text-secondary text-lg leading-relaxed mb-5">
          A seguir uma lista de perguntas frequentes, para que você tire todas as dúvidas sobre nossos produtos e procedimentos de venda, e envio.
        </p>
        <p className="text-text text-lg leading-relaxed mb-5">
          Qual é a materia prima básica que é feito os tênis?
        </p>
        <p className="text-text-secondary text-lg leading-relaxed mb-5">
          Nossos tênis são feitos com material sintético de alta proteção, e também de couro natural.
        </p>
        <br></br>
        <Link to="/about" className="self-start inline-block text-xs font-bold text-text uppercase border-b-2 tracking-[2.5px] hover:text-accent transition-colors duration-500">Saiba mais sobre nós.</Link>
        <br></br>
        <Link to="/our-stores" className="self-start inline-block text-xs font-bold text-text uppercase border-b-2 tracking-[2.5px] hover:text-accent transition-colors duration-500">Saiba mais sobre nossas lojas.</Link>
      </div>
    </section>
  );
}
/**/
