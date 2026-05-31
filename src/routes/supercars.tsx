import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Gauge, Zap, Timer, Flame } from "lucide-react";
import { SectionHeader } from "@/components/Section";
import carM4 from "@/assets/car-m4.jpg";
import carXm from "@/assets/car-xm.jpg";
import heroImg from "@/assets/hero-bmw.jpg";
import carIx from "@/assets/car-ix.jpg";

export const Route = createFileRoute("/supercars")({
  head: () => ({
    meta: [
      { title: "BMW Supercars — M8, XM, M5, M4 CSL" },
      { name: "description", content: "BMW's most extreme machines. The M8 Competition, XM Label, M5 and M4 CSL — performance, horsepower and engineering in cinematic detail." },
      { property: "og:title", content: "BMW Supercars" },
      { property: "og:description", content: "M8, XM, M5, M4 CSL — performance unleashed." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: SupercarsPage,
});

const CARS = [
  { name: "BMW M8 Competition", hp: 617, top: 190, accel: 3.0, engine: "4.4L Twin-Turbo V8", img: heroImg },
  { name: "BMW XM Label", hp: 738, top: 175, accel: 3.7, engine: "4.4L V8 Plug-in Hybrid", img: carXm },
  { name: "BMW M5", hp: 717, top: 190, accel: 3.4, engine: "4.4L V8 Hybrid", img: carIx },
  { name: "BMW M4 CSL", hp: 543, top: 191, accel: 3.6, engine: "3.0L Twin-Turbo Inline-6", img: carM4 },
];

function SupercarsPage() {
  const [active, setActive] = useState(0);
  const car = CARS[active];

  return (
    <div className="px-6 pb-20">
      <div className="mx-auto max-w-7xl pt-12">
        <SectionHeader
          eyebrow="Supercars"
          title="Performance, unleashed."
          description="Four machines. Zero compromise. The pinnacle of BMW M engineering."
        />

        <div className="relative rounded-3xl overflow-hidden glass-strong">
          <AnimatePresence mode="wait">
            <motion.img
              key={car.img}
              src={car.img}
              alt={car.name}
              width={1920}
              height={1088}
              loading="lazy"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.7 }}
              className="w-full h-[70vh] object-cover"
            />
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-8 md:p-12">
            <motion.div
              key={car.name + "-info"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="text-xs font-mono tracking-widest text-electric uppercase mb-2">M Performance / Supercar</div>
              <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight">{car.name}</h2>
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
                <Stat icon={Flame} label="Horsepower" value={`${car.hp} HP`} />
                <Stat icon={Gauge} label="Top Speed" value={`${car.top} mph`} />
                <Stat icon={Timer} label="0–60 mph" value={`${car.accel}s`} />
                <Stat icon={Zap} label="Engine" value={car.engine} />
              </div>
            </motion.div>
          </div>
        </div>

        {/* selector */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CARS.map((c, i) => (
            <button
              key={c.name}
              onClick={() => setActive(i)}
              className={`text-left rounded-2xl p-1 transition-all ${
                i === active ? "bg-gradient-electric glow-sm" : "glass hover:border-electric"
              }`}
            >
              <div className="rounded-2xl bg-background/80 p-4 h-full">
                <div className="text-xs font-mono text-electric">{String(i + 1).padStart(2, "0")} / 04</div>
                <div className="mt-2 font-semibold">{c.name}</div>
                <div className="mt-1 text-xs text-muted-foreground">{c.hp} HP — {c.accel}s 0–60</div>
              </div>
            </button>
          ))}
        </div>

        {/* speedometer-like graphic */}
        <div className="mt-16 grid lg:grid-cols-3 gap-6">
          {[
            { label: "Acceleration", value: ((5 - car.accel) / 5) * 100, suffix: `${car.accel}s` },
            { label: "Top Speed", value: (car.top / 200) * 100, suffix: `${car.top} mph` },
            { label: "Power Output", value: (car.hp / 800) * 100, suffix: `${car.hp} HP` },
          ].map((g) => (
            <div key={g.label} className="glass rounded-2xl p-6">
              <div className="text-xs font-mono tracking-widest text-electric uppercase">{g.label}</div>
              <div className="mt-2 font-display text-3xl font-bold">{g.suffix}</div>
              <div className="mt-4 h-2 rounded-full bg-muted overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${g.value}%` }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-gradient-electric"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof Gauge; label: string; value: string }) {
  return (
    <div className="glass rounded-xl p-4">
      <Icon className="text-electric mb-2" size={18} />
      <div className="text-[10px] font-mono tracking-widest uppercase text-muted-foreground">{label}</div>
      <div className="font-display text-lg font-bold mt-0.5">{value}</div>
    </div>
  );
}
