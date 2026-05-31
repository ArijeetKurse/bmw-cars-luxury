import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles, Cpu, Battery, Eye } from "lucide-react";
import { SectionHeader } from "@/components/Section";
import carConcept from "@/assets/car-concept.jpg";

export const Route = createFileRoute("/upcoming-cars")({
  head: () => ({
    meta: [
      { title: "Upcoming BMW Cars — Neue Klasse & Vision Concepts" },
      { name: "description", content: "BMW's future lineup: Neue Klasse, electric SUVs, autonomous concepts and BMW Vision vehicles. The roadmap to tomorrow." },
      { property: "og:title", content: "Upcoming BMW Cars" },
      { property: "og:description", content: "The future of BMW mobility." },
      { property: "og:image", content: carConcept },
    ],
  }),
  component: UpcomingPage,
});

const CONCEPTS = [
  { name: "Neue Klasse Sedan", year: "2025", body: "BMW's new generation EV platform — sixth-gen eDrive, +30% range." },
  { name: "Vision iX Future", year: "2026", body: "Electric SAV with autonomous L3, panoramic glass canopy." },
  { name: "M Vision Concept", year: "2027", body: "Electric M performance — quad motor, instant 1000+ HP." },
  { name: "Autonomous i5 GT", year: "2028", body: "Level 4 autonomous grand tourer with reconfigurable cabin." },
];

const ROADMAP = [
  { year: "2025", title: "Neue Klasse Launch", body: "First production vehicles from the new EV platform." },
  { year: "2026", title: "L3 Autonomy Rollout", body: "Highway pilot in all flagship models." },
  { year: "2028", title: "All-Electric M", body: "First fully electric M Performance car." },
  { year: "2030", title: "50% Electric Sales", body: "Half of all BMW deliveries fully electric." },
];

function UpcomingPage() {
  return (
    <div className="px-6 pb-20">
      <div className="mx-auto max-w-7xl pt-12">
        <SectionHeader
          eyebrow="Future Mobility"
          title="Tomorrow, engineered today."
          description="Concept vehicles, electric platforms and autonomous intelligence — the BMW roadmap to the next decade."
        />

        {/* Hero concept */}
        <div className="relative rounded-3xl overflow-hidden glass-strong">
          <img
            src={carConcept}
            alt="BMW Vision concept car"
            width={1920}
            height={1200}
            loading="lazy"
            className="w-full h-[60vh] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
          <div className="absolute inset-y-0 left-0 flex items-center p-8 md:p-12 max-w-2xl">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-electric uppercase mb-3">
                <Sparkles size={14} /> Vision Concept / 2026
              </div>
              <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight">
                The Neue<br />Klasse Era
              </h2>
              <p className="mt-4 text-muted-foreground">
                A radical rethinking of electric mobility. New platform, new architecture,
                new philosophy.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Concept grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {CONCEPTS.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-6 hover-lift relative overflow-hidden group"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-electric/10 blur-3xl group-hover:bg-electric/30 transition" />
              <div className="text-xs font-mono text-electric">{c.year}</div>
              <h3 className="mt-2 font-display text-xl font-bold">{c.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Tech pillars */}
        <div className="grid sm:grid-cols-3 gap-5 mt-16">
          {[
            { icon: Battery, title: "Sixth-Gen eDrive", body: "30% more range, 30% faster charging, 50% efficiency boost." },
            { icon: Cpu, title: "Neural OS", body: "AI-driven cabin learning your habits, preferences and routes." },
            { icon: Eye, title: "L3 Autonomy", body: "Hands-off highway driving, deployed by 2026 across the range." },
          ].map((t) => (
            <div key={t.title} className="glass-strong rounded-2xl p-6 neon-border">
              <t.icon className="text-electric mb-3" size={26} />
              <h4 className="font-display text-lg font-bold">{t.title}</h4>
              <p className="text-sm text-muted-foreground mt-2">{t.body}</p>
            </div>
          ))}
        </div>

        {/* Roadmap */}
        <div className="mt-16">
          <h3 className="font-display text-2xl font-bold mb-6">Strategic Roadmap</h3>
          <div className="relative pl-6 border-l-2 border-electric/40">
            {ROADMAP.map((r, i) => (
              <motion.div
                key={r.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative mb-8 last:mb-0"
              >
                <div className="absolute -left-[31px] top-2 h-4 w-4 rounded-full bg-electric glow-sm" />
                <div className="glass rounded-xl p-5">
                  <div className="text-xs font-mono text-electric">{r.year}</div>
                  <div className="font-semibold mt-1">{r.title}</div>
                  <div className="text-sm text-muted-foreground mt-1">{r.body}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
