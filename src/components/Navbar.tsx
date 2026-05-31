import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BmwLogo } from "./BmwLogo";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/price-range", label: "Price Range" },
  { to: "/car-segments", label: "Segments" },
  { to: "/service-costs", label: "Service" },
  { to: "/supercars", label: "Supercars" },
  { to: "/upcoming-cars", label: "Upcoming" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`glass-strong w-full max-w-6xl rounded-2xl transition-all duration-500 ${
          scrolled ? "shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]" : ""
        }`}
        style={{
          borderColor: scrolled ? "oklch(0.72 0.18 230 / 0.3)" : undefined,
        }}
      >
        <div className="flex items-center justify-between px-4 py-3 lg:px-6">
          <Link to="/" className="flex items-center gap-2 group">
            <BmwLogo size={36} className="group-hover:rotate-180 transition-transform duration-700" />
            <span className="font-display text-lg font-bold tracking-widest hidden sm:inline">
              BMW
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-electric" }}
                inactiveProps={{ className: "text-foreground/70 hover:text-foreground" }}
                className="relative px-3 py-2 text-sm font-medium transition-colors duration-300"
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {isActive && (
                      <span className="absolute inset-x-3 -bottom-px h-px bg-gradient-electric glow-sm" />
                    )}
                  </>
                )}
              </Link>
            ))}
          </div>

          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-lg glass"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t border-border/50 px-4 py-3 space-y-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-electric bg-electric/10" }}
                className="block px-3 py-2 rounded-lg text-sm font-medium"
              >
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
