// Categories index.tsx

import tenisBranco from "@/assets/images/products/tenis-branco.jpg";
import tenisCinza from "@/assets/images/products/tenis-cinza.jpg";
import tenisColorido from "@/assets/images/products/tenis-colorido.jpg";
import tenisFuturista from "@/assets/images/products/tenis-futurista.jpg";
import { Button } from "../Button";
import { Link } from "@tanstack/react-router";

const categories = [
  { name: "Casual", image: tenisBranco },
  { name: "Esporte", image: tenisCinza },
  { name: "Moderno", image: tenisColorido },
  { name: "Futurista", image: tenisFuturista },
];

export const Categories = () => {
  return (
    <section className="container flex gap-2 lg:grid lg:grid-cols-4 lg:gap-2 mb-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory">
      {categories.map((category, index) => (
        <div
          key={index}
          className="h-125 bg-center bg-cover rounded-[20px] relative flex justify-center items-center shrink-0 w-[95%] 
                    md:w-1/2 lg:w-full snap-center"
          style={{ backgroundImage: `url(${category.image})` }}
        >
          <div className="absolute inset-0 bg-black/30 rounded-[20px]" />

          <div className="relative">            
            <Button variant="secondary">
              <Link to="/products">{category.name}</Link>
            </Button>
          </div>
        </div>
      ))}
    </section>
  );
};

// End of Categories index.tsx
