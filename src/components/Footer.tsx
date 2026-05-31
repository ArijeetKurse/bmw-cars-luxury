import { Link } from "@tanstack/react-router";
import { BmwLogo } from "./BmwLogo";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-border/40">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric to-transparent" />
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <BmwLogo size={42} />
              <div>
                <div className="font-display text-xl font-bold tracking-widest">BMW</div>
                <div className="text-xs text-muted-foreground">Sheer Driving Pleasure</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground max-w-md">
              Bayerische Motoren Werke AG — engineering luxury, performance and the
              future of mobility since 1916. Munich, Germany.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3 text-electric">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/price-range" className="hover:text-foreground transition">Price Range</Link></li>
              <li><Link to="/car-segments" className="hover:text-foreground transition">Segments</Link></li>
              <li><Link to="/supercars" className="hover:text-foreground transition">Supercars</Link></li>
              <li><Link to="/upcoming-cars" className="hover:text-foreground transition">Upcoming</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3 text-electric">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground transition">About BMW</Link></li>
              <li><Link to="/service-costs" className="hover:text-foreground transition">Service</Link></li>
              <li><Link to="/contact" className="hover:text-foreground transition">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-border/40 flex flex-col md:flex-row gap-4 justify-between text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} BMW AG. Concept showcase — not affiliated.</p>
          <p className="font-mono tracking-widest">MUNICH • DE • EST. 1916</p>
        </div>
      </div>
    </footer>
  );
}
