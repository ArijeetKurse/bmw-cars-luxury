import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Building2, Factory, Users, Award } from "lucide-react";
import { SectionHeader } from "@/components/Section";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About BMW — Bayerische Motoren Werke" },
      { name: "description", content: "BMW: founded 1916 in Munich, Germany. A global luxury automotive manufacturer operating in 140+ countries." },
      { property: "og:title", content: "About BMW" },
      { property: "og:description", content: "Bavarian engineering and global luxury since 1916." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="px-6 pb-20">
      <div className="mx-auto max-w-6xl pt-12">
        <SectionHeader
          eyebrow="Bayerische Motoren Werke"
          title="A century of Bavarian precision."
          description="Founded in 1916 in Munich, Germany. BMW has evolved from aircraft engines into one of the world's defining luxury automotive brands — a global manufacturer in over 140 countries."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-16">
          {[
            { icon: Building2, k: "1916", v: "Founded in Munich" },
            { icon: Factory, k: "30+", v: "Production sites worldwide" },
            { icon: Users, k: "150K+", v: "Global employees" },
            { icon: Award, k: "140+", v: "Countries served" },
          ].map((s, i) => (
            <motion.div
              key={s.k}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 hover-lift"
            >
              <s.icon className="text-electric mb-3" size={26} />
              <div className="font-display text-3xl font-bold">{s.k}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.v}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mt-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-2xl p-8 md:p-10"
          >
            <h3 className="text-2xl font-display font-bold mb-4">Our Heritage</h3>
            <p className="text-muted-foreground leading-relaxed">
              From Bavarian Motor Works' first aircraft engine in 1917 to the launch
              of the M Division in 1972 and the i-Series electric platform, BMW has
              consistently pushed the boundary between engineering, design and
              emotion. Today, the brand stands at the forefront of electric mobility,
              autonomous technology and digital experience.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-2xl p-8 md:p-10"
          >
            <h3 className="text-2xl font-display font-bold mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To shape the premium mobility of the future. Through electrification,
              digitalization, connectivity and uncompromising design, BMW continues
              to deliver the ultimate driving machine — for every road, every
              driver, every era.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
