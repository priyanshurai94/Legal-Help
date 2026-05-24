import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Scale } from "lucide-react";
import { Container } from "../ui/Container";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact Us", to: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const closeMenu = () => setIsOpen(false);
  const isLightNav = scrolled || isOpen || !isHome;

  const inactiveLinkClass = isLightNav
    ? "text-gray-600 hover:text-navy-800"
    : "text-navy-100/90 hover:text-white";

  const logoTextClass = isLightNav ? "text-navy-900" : "text-white";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isLightNav
          ? "glass shadow-sm shadow-navy-900/5 border-b border-gray-200/60"
          : "bg-transparent"
      }`}
    >
      <Container>
        <nav className="flex h-16 lg:h-[4.5rem] items-center justify-between">
          <Link
            to="/"
            className={`flex items-center gap-2.5 font-bold text-lg transition-colors duration-300 ${logoTextClass}`}
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-300 ${
                isLightNav
                  ? "bg-navy-800 text-white shadow-sm"
                  : "bg-white/15 text-white ring-1 ring-white/20 backdrop-blur-sm"
              }`}
            >
              <Scale className="h-5 w-5" />
            </span>
            <span className="font-display">Legal Help</span>
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                      isActive
                        ? isLightNav
                          ? "text-navy-800 bg-navy-50"
                          : "text-white bg-white/15"
                        : inactiveLinkClass
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link
            to="/contact"
            className={`hidden lg:inline-flex items-center rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98] ${
              isLightNav
                ? "bg-navy-800 text-white hover:bg-navy-700 shadow-md shadow-navy-900/15"
                : "bg-white text-navy-900 hover:bg-navy-50 shadow-lg shadow-black/10"
            }`}
          >
            Get Assistance
          </Link>

          <button
            type="button"
            className={`lg:hidden p-2.5 rounded-lg transition-colors ${
              isLightNav
                ? "text-navy-800 hover:bg-gray-100"
                : "text-white hover:bg-white/10"
            }`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
            isOpen ? "max-h-[480px] opacity-100 pb-6" : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-gray-200/80 pt-4">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-navy-50 text-navy-800"
                          : "text-gray-700 hover:bg-navy-50 hover:text-navy-800"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li className="mt-3 px-1">
                <Link
                  to="/contact"
                  onClick={closeMenu}
                  className="block text-center rounded-xl bg-navy-800 px-5 py-3.5 text-sm font-semibold text-white transition-all hover:bg-navy-700 hover:shadow-lg active:scale-[0.98]"
                >
                  Get Assistance
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </header>
  );
}
