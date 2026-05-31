import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Car, Mountain, Wind, Flame, Zap } from "lucide-react";
import { SectionHeader } from "@/components/Section";
import carM4 from "@/assets/car-m4.jpg";
import carIx from "@/assets/car-ix.jpg";
import carXm from "@/assets/car-xm.jpg";

export const Route = createFileRoute("/car-segments")({
  head: () => ({
    meta: [
      { title: "BMW Car Segments — Sedans, SUVs, Coupes, M & Electric" },
      { name: "description", content: "Browse BMW by segment: Sedans, SUVs, Coupes, performance M Cars and Electric Vehicles. Every machine, its purpose." },
      { property: "og:title", content: "BMW Car Segments" },
      { property: "og:description", content: "Every BMW, organized by segment." },
    ],
  }),
  component: SegmentsPage,
});

const SEGMENTS = [
  { id: "sedan", label: "Sedans", icon: Car, models: ["3 Series", "5 Series", "7 Series"], img: carIx, accent: "0–62 mph in 4.1s" },
  { id: "suv", label: "SUVs", icon: Mountain, models: ["X1", "X3", "X5", "X7"], img: carXm, accent: "Adaptive xDrive" },
  { id: "coupe", label: "Coupes", icon: Wind, models: ["2 Series Coupe", "4 Series Coupe", "8 Series Coupe"], img: carM4, accent: "Aerodynamic art" },
  { id: "m", label: "M Performance", icon: Flame, models: ["M2", "M3", "M4", "M5", "M8"], img: carM4, accent: "Track DNA" },
  { id: "ev", label: "Electric", icon: Zap, models: ["i4", "i5", "i7", "iX"], img: carIx, accent: "Zero emission" },
];

function SegmentsPage() {
  const [active, setActive] = useState(SEGMENTS[0]);

  return (
    <div className="px-6 pb-20">
      <div className="mx-auto max-w-7xl pt-12">
        <SectionHeader
          eyebrow="Segments"
          title="Every BMW, its purpose."
          description="From the precision of the 3 Series to the brute force of the M8, explore the full lineup by segment."
        />

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {SEGMENTS.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s)}
              className={`group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                active.id === s.id
                  ? "bg-gradient-electric text-primary-foreground glow-sm"
                  : "glass hover:border-electric"
              }`}
            >
              <s.icon size={16} />
              {s.label}
            </button>
          ))}
        </div>

        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-2 gap-8 items-center"
        >
          <div className="relative rounded-2xl overflow-hidden glass-strong group">
            <img
              src={active.img}
              alt={`${active.label} segment`}
              width={1280}
              height={800}
              loading="lazy"
              className="w-full h-80 lg:h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="text-xs font-mono tracking-widest text-electric uppercase">{active.accent}</div>
              <div className="text-3xl font-display font-bold mt-1">{active.label}</div>
            </div>
          </div>

          <div className="space-y-3">
            {active.models.map((m, i) => (
              <motion.div
                key={m}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-xl p-5 flex items-center justify-between hover-lift group cursor-pointer"
              >
                <div>
                  <div className="text-xs font-mono text-electric">{String(i + 1).padStart(2, "0")}</div>
                  <div className="text-lg font-semibold">BMW {m}</div>
                </div>
                <div className="text-right text-xs text-muted-foreground font-mono">
                  <div>HP <span className="text-foreground">{300 + i * 80}</span></div>
                  <div>0–60 <span className="text-foreground">{(4.5 - i * 0.3).toFixed(1)}s</span></div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
