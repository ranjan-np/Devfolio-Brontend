import { Menu, SunMoon } from "lucide-react";
import { useThemeStore } from "@/store/themeStore";

interface NavBarSectionProps {
  data: any;
}

function NavBarSection({ data }: NavBarSectionProps) {
  const {toggleTheme} = useThemeStore();
  const navItems = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const firstLetter =
    data?.profileInfo?.fullName?.charAt(0)?.toUpperCase() || "A";

  return (
    <nav id="nav" className="container m-auto w-full px-8 py-4 text-text-base-light dark:text-text-base-dark">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <a className="text-primary-base-light dark:text-primary-base-dark text-xl font-bold" href="#hero">
          {firstLetter}
        </a>

        {/* Desktop Nav */}
        <div className="hidden space-x-8 md:flex">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="hover:text-primary-base-light dark:hover:text-primary-base-dark transition-all duration-200"
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="cursor-pointer">
          <SunMoon onClick={toggleTheme}/>
        </div>

        {/* Mobile Icon (non-functional) */}
        {/* <button
          className="p-2 md:hidden"
          aria-label="Open Menu"
        >
          <Menu size={24} />
        </button> */}
      </div>
    </nav>
  );
}

export default NavBarSection;
