
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ArrowUpRight,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

import { useTheme } from "../../context/ThemeContext";

const navigationLinks = [
  { label: "Home", path: "/" },
  { label: "Properties", path: "/properties" },
  { label: "Projects", path: "/projects" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

function Navbar() {
  const { theme, toggleTheme } = useTheme();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  const navLinkClass = ({ isActive }) =>
    `relative py-2 text-[13px] font-medium transition-colors duration-300 ${
      isActive
        ? "text-foreground after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-accent"
        : "text-muted hover:text-foreground"
    }`;

  return (
    <header
      className={`fixed left-0 top-0 z-[1000] w-full border-b transition-all duration-300 ${
        isScrolled
          ? "border-[var(--color-border)] bg-background shadow-lg"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="container-main grid min-h-[88px] grid-cols-[1fr_auto_1fr] items-center gap-6 max-[900px]:flex max-[900px]:justify-between max-[900px]:min-h-[80px] max-[480px]:min-h-[72px]">

        <Link
          to="/"
          onClick={closeMenu}
          className="flex w-fit shrink-0 items-center gap-2.5 text-foreground"
          aria-label="Premium Estates Home"
        >
          <span className="grid size-[43px] place-items-center bg-primary font-heading text-[25px] text-white">
            P.
          </span>

          <span className="flex flex-col text-[10px] font-bold leading-[1.5] tracking-[2px]">
            <span>PREMIUM</span>
            <span>ESTATES</span>
          </span>
        </Link>

        <div className="flex items-center justify-center gap-[clamp(18px,2.5vw,36px)] whitespace-nowrap max-[900px]:hidden">
          {navigationLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={navLinkClass}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center justify-self-end gap-3 max-[900px]:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${
              theme === "dark" ? "light" : "dark"
            } theme`}
            className="grid size-[42px] shrink-0 place-items-center rounded-full border border-[var(--color-border)] text-foreground transition-colors hover:bg-surface"
          >
            {theme === "dark" ? (
              <Sun size={19} strokeWidth={1.7} />
            ) : (
              <Moon size={19} strokeWidth={1.7} />
            )}
          </button>

          <Link
            to="/contact"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-3 bg-primary px-5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent max-[900px]:hidden"
          >
            Book a Viewing
            <ArrowUpRight size={17} />
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="hidden size-[42px] place-items-center border border-[var(--color-border)] text-foreground transition-colors hover:bg-surface max-[900px]:grid"
          >
            {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        inert={!isMenuOpen}
        className={`absolute left-0 top-full flex w-full flex-col gap-1 border-t border-[var(--color-border)] bg-background px-6 py-5 shadow-lg transition-all duration-300 min-[901px]:hidden ${
          isMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        {navigationLinks.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            onClick={closeMenu}
            className={({ isActive }) =>
              `py-3 text-sm transition-colors ${
                isActive
                  ? "font-semibold text-accent"
                  : "text-muted hover:text-foreground"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}

        <Link
          to="/contact"
          onClick={closeMenu}
          className="mt-3 inline-flex min-h-11 w-fit items-center justify-center gap-3 bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-accent"
        >
          Book a Viewing
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
