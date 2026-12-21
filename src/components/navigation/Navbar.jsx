
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ArrowUpRight,
  Menu,
  Moon,
  Sun,
  UserPlus,
  X,
} from "lucide-react";

import { useTheme } from "../../context/ThemeContext";
import defaultLogo from "../../assets/logo.jpeg";

const navigationLinks = [
  { label: "Home", path: "/" },
  { label: "Properties", path: "/properties" },
  { label: "Projects", path: "/projects" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const copper = {
  primary: "#FF875F",
  deep: "#C66B42",
  soft: "#FFC2A5",
  white: "#FFFFFF",
  dark: "#101512",
};

const navbarTheme = {
  dark: {
    background: "rgba(16, 21, 18, 0.82)",
    scrolledBackground: "rgba(16, 21, 18, 0.97)",
    mobileBackground: "rgba(16, 21, 18, 0.98)",
    border: "rgba(255, 135, 95, 0.25)",
  },
  light: {
    background: "rgba(32, 39, 42, 0.90)",
    scrolledBackground: "rgba(32, 39, 42, 0.97)",
    mobileBackground: "rgba(32, 39, 42, 0.98)",
    border: "rgba(255, 135, 95, 0.35)",
  },
};

function Navbar({
  onOpenAuth,
  logoSrc = defaultLogo,
  logoAlt = "Asmi Garden City Official Logo",
}) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const activeTheme = isDark ? navbarTheme.dark : navbarTheme.light;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    setLogoError(false);
  }, [logoSrc]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1080) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  const handleAuthClick = (mode) => (e) => {
    closeMenu();

    if (typeof onOpenAuth === "function") {
      e.preventDefault();
      onOpenAuth(mode);
    }
  };

  const navLinkClass = ({ isActive }) =>
    `relative whitespace-nowrap py-2 text-[13px] font-semibold tracking-wide transition-all duration-300 ${
      isActive
        ? "after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-[#FF875F] after:shadow-[0_0_12px_rgba(255,135,95,0.95)]"
        : "hover:drop-shadow-[0_0_12px_rgba(255,135,95,0.9)]"
    }`;

  const navLinkStyle = {
    color: copper.white,
    textShadow: "0 1px 6px rgba(0,0,0,0.9)",
  };

  const glassButtonStyle = {
    color: copper.white,
    backgroundColor: "rgba(16,21,18,0.94)",
    border: `1px solid ${activeTheme.border}`,
  };

  const copperButtonStyle = {
    color: copper.dark,
    background:
      "linear-gradient(110deg, #C66B42, #FF875F, #FFC2A5)",
    border: `1px solid ${copper.soft}`,
    boxShadow: "0 0 18px rgba(255,135,95,0.35)",
  };

  return (
    <header
      className="fixed inset-x-0 top-0 z-[1000] w-full border-b backdrop-blur-xl transition-all duration-300"
      style={{
        backgroundColor: isScrolled
          ? activeTheme.scrolledBackground
          : activeTheme.background,
        borderColor: activeTheme.border,
        boxShadow: isScrolled
          ? "0 8px 30px rgba(0,0,0,0.3)"
          : "0 4px 20px rgba(0,0,0,0.12)",
      }}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex min-h-[112px] w-full max-w-[1600px] items-center justify-between gap-5 px-4 sm:px-6 lg:px-10 2xl:px-14 max-[480px]:min-h-[100px]"
      >
        <Link
          to="/"
          onClick={closeMenu}
          aria-label="Asmi Garden City Home"
          className="group flex w-[112px] shrink-0 flex-col items-center justify-center gap-1.5"
        >
          <span
            className="flex size-12 items-center justify-center overflow-hidden rounded-lg border-2 bg-white p-1 transition-all duration-300 group-hover:border-[#FF875F]"
            style={{
              borderColor: copper.deep,
              boxShadow: "0 0 18px rgba(255,135,95,0.3)",
            }}
          >
            {logoSrc && !logoError ? (
              <img
                src={logoSrc}
                alt={logoAlt}
                onError={() => setLogoError(true)}
                className="block h-full w-full rounded-md object-contain"
              />
            ) : (
              <span
                className="font-heading text-xl font-semibold"
                style={{ color: copper.deep }}
              >
                A.
              </span>
            )}
          </span>

          <span className="flex flex-col items-center leading-none">
            <span
              className="text-[10px] font-bold tracking-[1.8px]"
              style={{ color: copper.white }}
            >
              ASMI GARDEN
            </span>
            <span
              className="mt-1 text-[9px] font-semibold tracking-[2.5px]"
              style={{ color: copper.primary }}
            >
              CITY
            </span>
          </span>
        </Link>

        <div className="flex flex-1 items-center justify-center gap-[clamp(16px,2vw,32px)] whitespace-nowrap max-[1080px]:hidden">
          {navigationLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={navLinkClass}
              style={navLinkStyle}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
            className="grid size-10 shrink-0 place-items-center rounded-full border backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,135,95,0.4)]"
            style={{
              color: copper.primary,
              backgroundColor: copper.dark,
              borderColor: copper.deep,
            }}
          >
            {isDark ? (
              <Sun size={17} strokeWidth={1.9} />
            ) : (
              <Moon size={17} strokeWidth={1.9} />
            )}
          </button>

          <Link
            to="/login"
            onClick={handleAuthClick("login")}
            className="inline-flex min-h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-xl border px-3.5 text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(255,135,95,0.35)] max-[1080px]:hidden"
            style={glassButtonStyle}
          >
            Sign In
          </Link>

          <Link
            to="/signup"
            onClick={handleAuthClick("signup")}
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-4 text-xs font-bold transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 max-[1080px]:hidden"
            style={copperButtonStyle}
          >
            <UserPlus size={14} strokeWidth={2.3} />
            <span>Sign Up</span>
          </Link>

          <Link
            to="/contact"
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border px-4 text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(255,135,95,0.35)] max-[640px]:hidden"
            style={glassButtonStyle}
          >
            Book a Viewing
            <ArrowUpRight size={15} style={{ color: copper.primary }} />
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="hidden size-10 shrink-0 place-items-center rounded-xl border transition-all duration-300 max-[1080px]:grid"
            style={glassButtonStyle}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        className={`absolute inset-x-0 top-full flex flex-col gap-1.5 border-t px-4 py-5 shadow-2xl backdrop-blur-xl transition-all duration-300 sm:px-6 min-[1081px]:hidden ${
          isMenuOpen
            ? "pointer-events-auto visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-2 opacity-0"
        }`}
        style={{
          backgroundColor: activeTheme.mobileBackground,
          borderColor: activeTheme.border,
        }}
      >
        {navigationLinks.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            onClick={closeMenu}
            className={({ isActive }) =>
              `flex items-center justify-between rounded-xl border px-3.5 py-3 text-sm transition-all duration-300 ${
                isActive
                  ? "border-[#FF875F]/50 bg-[#FF875F]/15 font-semibold shadow-[0_0_14px_rgba(255,135,95,0.15)]"
                  : "border-transparent hover:border-white/10 hover:bg-white/10"
              }`
            }
            style={navLinkStyle}
          >
            <span>{item.label}</span>
            <span
              className="size-1.5 rounded-full"
              style={{
                backgroundColor: copper.primary,
                boxShadow: "0 0 10px rgba(255,135,95,0.8)",
              }}
            />
          </NavLink>
        ))}

        <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
          <Link
            to="/login"
            onClick={handleAuthClick("login")}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border px-4 text-sm font-semibold"
            style={glassButtonStyle}
          >
            Sign In
          </Link>

          <Link
            to="/signup"
            onClick={handleAuthClick("signup")}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-bold"
            style={copperButtonStyle}
          >
            <UserPlus size={15} />
            <span>Sign Up</span>
          </Link>
        </div>

        <Link
          to="/contact"
          onClick={closeMenu}
          className="mt-1 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border px-5 text-sm font-semibold"
          style={glassButtonStyle}
        >
          Book a Viewing
          <ArrowUpRight size={17} style={{ color: copper.primary }} />
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
