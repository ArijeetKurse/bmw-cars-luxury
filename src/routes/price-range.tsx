import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Calculator, ChevronRight } from "lucide-react";
import { SectionHeader } from "@/components/Section";

export const Route = createFileRoute("/price-range")({
  head: () => ({
    meta: [
      { title: "BMW Price Range — Models & Pricing" },
      { name: "description", content: "Explore BMW pricing across entry luxury, executive, SUV and electric lineups. Configure your model with an interactive pricing calculator." },
      { property: "og:title", content: "BMW Price Range" },
      { property: "og:description", content: "Interactive pricing across the full BMW lineup." },
    ],
  }),
  component: PricePage,
});

type Model = { name: string; price: number; tagline: string };
type Category = { id: string; label: string; models: Model[] };

const CATEGORIES: Category[] = [
  {
    id: "entry",
    label: "Entry Luxury",
    models: [
      { name: "BMW 2 Series", price: 38000, tagline: "Driver-first compact coupe" },
      { name: "BMW 3 Series", price: 45000, tagline: "The sports sedan benchmark" },
    ],
  },
  {
    id: "exec",
    label: "Executive Luxury",
    models: [
      { name: "BMW 5 Series", price: 58000, tagline: "Business class, redefined" },
      { name: "BMW 7 Series", price: 96000, tagline: "Flagship limousine" },
    ],
  },
  {
    id: "suv",
    label: "SUVs",
    models: [
      { name: "BMW X1", price: 41000, tagline: "Compact Sport Activity" },
      { name: "BMW X3", price: 49000, tagline: "Mid-size versatility" },
      { name: "BMW X5", price: 65000, tagline: "Pinnacle of presence" },
      { name: "BMW X7", price: 84000, tagline: "Full-size 3-row luxury" },
    ],
  },
  {
    id: "ev",
    label: "Electric",
    models: [
      { name: "BMW i4", price: 53000, tagline: "Electric Gran Coupe" },
      { name: "BMW i5", price: 67000, tagline: "Pure electric executive" },
      { name: "BMW i7", price: 120000, tagline: "Electric flagship" },
      { name: "BMW iX", price: 89000, tagline: "Electric SAV future" },
    ],
  },
];

function PricePage() {
  const [budget, setBudget] = useState(80000);
  const [active, setActive] = useState<string>("all");

  const filtered = CATEGORIES.flatMap((c) =>
    c.models.filter((m) => m.price <= budget && (active === "all" || c.id === active)).map((m) => ({ ...m, cat: c.label })),
  );

  return (
    <div className="px-6 pb-20">
      <div className="mx-auto max-w-7xl pt-12">
        <SectionHeader
          eyebrow="Price Range"
          title="Find your BMW. Configure your future."
          description="Filter by category and budget. All prices in USD MSRP, indicative."
        />

        {/* Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong rounded-2xl p-6 md:p-8 mb-10"
        >
          <div className="flex items-center gap-2 mb-5 text-electric">
            <Calculator size={18} />
            <span className="text-xs font-mono tracking-widest uppercase">Pricing Calculator</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <label className="text-sm text-muted-foreground">Max budget</label>
              <div className="mt-2 text-4xl font-display font-bold text-gradient-electric">
                ${budget.toLocaleString()}
              </div>
              <input
                type="range"
                min={30000}
                max={150000}
                step={1000}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="mt-4 w-full accent-[var(--electric)]"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1 font-mono">
                <span>$30K</span><span>$150K</span>
              </div>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Category</label>
              <div className="mt-2 flex flex-wrap gap-2">
                {[{ id: "all", label: "All" }, ...CATEGORIES.map((c) => ({ id: c.id, label: c.label }))].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setActive(c.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      active === c.id
                        ? "bg-gradient-electric text-primary-foreground glow-sm"
                        : "glass hover:border-electric"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <div className="mt-6 text-sm text-muted-foreground">
                <span className="text-electric font-mono">{filtered.length}</span> models in range
              </div>
            </div>
          </div>
        </motion.div>

        {/* Model grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((m, i) => (
            <motion.div
              key={m.name}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="group glass rounded-2xl p-6 hover-lift relative overflow-hidden"
            >
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-electric/10 blur-3xl group-hover:bg-electric/30 transition" />
              <div className="text-xs font-mono tracking-widest text-electric uppercase">{m.cat}</div>
              <h3 className="mt-2 text-xl font-display font-bold">{m.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{m.tagline}</p>
              <div className="mt-5 pt-5 border-t border-border/40 flex items-end justify-between">
                <div>
                  <div className="text-xs text-muted-foreground">Starting at</div>
                  <div className="font-display text-2xl font-bold">${m.price.toLocaleString()}</div>
                </div>
                <ChevronRight className="text-electric group-hover:translate-x-1 transition" />
              </div>
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center text-muted-foreground py-16">
              No models in this range. Increase your budget to reveal more BMWs.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
