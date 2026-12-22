// Header Section index.tsx
import Logo from "@/assets/images/logo/logo.svg";
import IconUser from "@/assets/images/icons/user.svg";
import IconAbout from "@/assets/images/icons/about.svg";
import { Link } from "@tanstack/react-router";
import { MenuMobile } from "../MenuMobile";
import { ShoppingCart } from "../ShoppingCart";


export interface NavLink {
  name: string;
  href: string;
}

const navLinks: NavLink[] = [
  {name: "Masculino", href: "/products/category/masculino"},
  {name: "Feminino", href: "/products/category/feminino"},
  {name: "Outlet", href: "/products/category/outlet"},
]

export const Header = () => {
  return (
    <div className="relative">
      <header className="fixed top-2 left-0 right-0 z-4 mx-4">
        
        <div className="bg-white text-black max-w-330 mx-auto flex justify-between items-center py-2 px-4 rounded-2xl mt-2">

          <Link to="/">
            <img src={Logo} alt="Logo SyntaxWear" className="w-32 md:w-36" />
          </Link>

          <nav className="hidden lg:block">
            <ul className="flex gap-6">
              {navLinks.map((link) => (
                <Link to={link.href} key={link.name}>
                  {link.name}
                </Link>
              ))}
            </ul>
          </nav>
        

          <nav>
            <ul className="flex gap-4 md:gap-8 items-center">
              <li className="hidden lg:block">                
                <Link to="/our-stores">Nossas Lojas</Link>
              </li>
              <li className="hidden lg:block">
                <Link to="/about">Sobre</Link>
              </li>
              <li className="lg:hidden">
                <MenuMobile navLinks={navLinks}/>
              </li>
              <li className="hidden lg:block">
                <Link to="/sign-in">
                  <img src={IconUser} alt="Ícone de Login" />
                </Link>
                {/* <a href="/sign-in">
                  <img src={IconUser} alt="Ícone de login" />
                </a> */}
              </li>
              <li className="hidden lg:block">
                <Link to="/about">
                  <img src={IconAbout} alt="Ícone de sobre" />
                </Link>
              </li>
              <li>                
                <ShoppingCart />
              </li>
            </ul>
          </nav>

        </div>

      </header>
    </div>
  );
};
// End of Header Section index.tsx
