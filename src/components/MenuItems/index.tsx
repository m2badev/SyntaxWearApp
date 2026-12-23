//
import { Link } from "@tanstack/react-router";
//
const menus = [
  { title: "Masculino", items: ["Casual", "Esporte", "Moderno", "Futurista"] },
  { title: "Feminino", items: ["Casual", "Esporte", "Moderno", "Futurista"] },
  { title: "Outlet", items: ["Masculino", "Feminino"] },
  { title: "Sobre", items: ["Quem Somos", "Missão"] },
];

export const MenuItems = () => {
  return (
    <div className="flex flex-col sm:flex-row gap-8">
      {menus.map(({ title, items }) => (
        <nav key={title}>
          <ul className="flex flex-col gap-4">
            <li>
              <p className="font-normal text-surface-alt text-xl">{title}</p>
            </li>
            {items.map((item) => (
              <li key={item}>
                <Link
                  to="/products"
                  className="font-medium hover:text-text-tertiary transition-colors text-xl"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </div>
  );
};
// End of MenuItems
/*


*/
