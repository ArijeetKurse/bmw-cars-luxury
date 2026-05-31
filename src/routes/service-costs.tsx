import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Wrench, Activity } from "lucide-react";
import { SectionHeader } from "@/components/Section";

export const Route = createFileRoute("/service-costs")({
  head: () => ({
    meta: [
      { title: "BMW Service Costs — Maintenance & Repair Estimator" },
      { name: "description", content: "Estimate BMW service and maintenance costs. Interactive calculator for routine maintenance and major repairs." },
      { property: "og:title", content: "BMW Service Costs" },
      { property: "og:description", content: "Interactive service estimator and maintenance schedule." },
    ],
  }),
  component: ServicePage,
});

type Service = { id: string; label: string; price: number; category: "routine" | "major" };

const SERVICES: Service[] = [
  { id: "oil", label: "Oil Service", price: 180, category: "routine" },
  { id: "brake", label: "Brake Replacement", price: 850, category: "routine" },
  { id: "tire", label: "Tire Replacement", price: 1200, category: "routine" },
  { id: "battery", label: "Battery Replacement", price: 420, category: "routine" },
  { id: "trans", label: "Transmission Service", price: 1800, category: "major" },
  { id: "susp", label: "Suspension Repair", price: 2400, category: "major" },
  { id: "engine", label: "Engine Components", price: 3600, category: "major" },
];

function ServicePage() {
  const [selected, setSelected] = useState<Set<string>>(new Set(["oil"]));

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });

  const total = useMemo(
    () => SERVICES.filter((s) => selected.has(s.id)).reduce((a, b) => a + b.price, 0),
    [selected],
  );

  const routine = SERVICES.filter((s) => s.category === "routine");
  const major = SERVICES.filter((s) => s.category === "major");

  return (
    <div className="px-6 pb-20">
      <div className="mx-auto max-w-7xl pt-12">
        <SectionHeader
          eyebrow="Service & Maintenance"
          title="Estimate. Schedule. Drive."
          description="Build your service quote from routine maintenance to major repairs. Real BMW-trained technician indicative pricing."
        />

        <div className="grid lg:grid-cols-[1fr_360px] gap-8 mt-12">
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-2 text-electric mb-4">
                <Wrench size={18} />
                <h3 className="font-display text-xl font-bold">Routine Maintenance</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {routine.map((s) => (
                  <ServiceCard key={s.id} s={s} active={selected.has(s.id)} onClick={() => toggle(s.id)} />
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-electric mb-4">
                <Activity size={18} />
                <h3 className="font-display text-xl font-bold">Major Repairs</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {major.map((s) => (
                  <ServiceCard key={s.id} s={s} active={selected.has(s.id)} onClick={() => toggle(s.id)} />
                ))}
              </div>
            </div>
          </div>

          {/* Sticky estimate */}
          <aside className="lg:sticky lg:top-32 h-fit">
            <div className="glass-strong rounded-2xl p-6 neon-border">
              <div className="text-xs font-mono tracking-widest text-electric uppercase">Your Estimate</div>
              <div className="mt-3 text-5xl font-display font-bold text-gradient-electric">
                ${total.toLocaleString()}
              </div>
              <div className="text-xs text-muted-foreground mt-1">{selected.size} service{selected.size === 1 ? "" : "s"} selected</div>

              <div className="my-5 h-px bg-border" />

              <div className="space-y-2 text-sm">
                {SERVICES.filter((s) => selected.has(s.id)).map((s) => (
                  <div key={s.id} className="flex justify-between">
                    <span className="text-muted-foreground">{s.label}</span>
                    <span className="font-mono">${s.price}</span>
                  </div>
                ))}
                {selected.size === 0 && <div className="text-muted-foreground text-sm">Select services to begin.</div>}
              </div>

              <button className="mt-6 w-full rounded-full bg-gradient-electric py-3 text-sm font-semibold text-primary-foreground glow-sm shine-on-hover">
                Book Service
              </button>
            </div>

            {/* mini diagnostics */}
            <div className="glass rounded-2xl p-6 mt-4">
              <div className="text-xs font-mono tracking-widest text-electric uppercase mb-3">Live Diagnostics</div>
              {[
                ["Engine", 96],
                ["Brakes", 84],
                ["Battery", 72],
                ["Tires", 91],
              ].map(([label, pct]) => (
                <div key={label as string} className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span>{label}</span>
                    <span className="font-mono text-electric">{pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-gradient-electric"
                      style={{ width: `${pct as number}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function ServiceCard({ s, active, onClick }: { s: Service; active: boolean; onClick: () => void }) {
  return (
    <motion.button
      whileHover={{ y: -3 }}
      onClick={onClick}
      className={`text-left rounded-xl p-4 transition-all ${
        active ? "bg-electric/10 border border-electric glow-sm" : "glass hover:border-electric"
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="font-semibold">{s.label}</div>
        <div className={`h-4 w-4 rounded-full border-2 ${active ? "bg-electric border-electric" : "border-muted-foreground"}`} />
      </div>
      <div className="mt-2 font-mono text-sm text-electric">${s.price}</div>
    </motion.button>
  );
}
