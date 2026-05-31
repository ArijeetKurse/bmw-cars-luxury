import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Gauge, Globe2, Trophy, Wrench, Cpu, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-bmw.jpg";
import { BmwLogo } from "@/components/BmwLogo";
import { Particles } from "@/components/Particles";
import { SectionHeader } from "@/components/Section";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BMW — Sheer Driving Pleasure" },
      { name: "description", content: "BMW: a futuristic digital showroom for luxury performance, electric mobility and the future of driving." },
      { property: "og:title", content: "BMW — Sheer Driving Pleasure" },
      { property: "og:description", content: "Engineering Excellence. Luxury Performance. Future Mobility." },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: Index,
});

function Counter({ to, suffix = "", duration = 2000 }: { to: number; suffix?: string; duration?: number }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);
  return <span>{val.toLocaleString()}{suffix}</span>;
}

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] -mt-24 pt-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 grid-bg opacity-60" />
        <Particles count={40} />

        {/* light streaks */}
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-0 h-px w-full bg-gradient-to-r from-transparent via-electric to-transparent opacity-40 animate-streak" />
          <div className="absolute top-2/3 left-0 h-px w-full bg-gradient-to-r from-transparent via-electric to-transparent opacity-20 animate-streak" style={{ animationDelay: "3s", animationDuration: "10s" }} />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pt-16 lg:pt-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8 animate-pulse-glow rounded-full"
            >
              <BmwLogo size={88} />
            </motion.div>

            <div className="inline-flex items-center gap-2 text-[10px] md:text-xs font-mono tracking-[0.4em] text-electric uppercase mb-6">
              <span className="h-px w-10 bg-electric" />
              EST. 1916 — MÜNCHEN
              <span className="h-px w-10 bg-electric" />
            </div>

            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight">
              Sheer
              <br />
              <span className="text-gradient-electric">Driving Pleasure</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base md:text-lg text-muted-foreground">
              Engineering Excellence. Luxury Performance. Future Mobility.
              <br />The ultimate machine, reimagined for the next century.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/car-segments"
                className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-electric px-7 py-3.5 text-sm font-semibold text-primary-foreground glow shine-on-hover"
              >
                Explore BMW
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/supercars"
                className="group relative inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold glass neon-border"
              >
                View Models
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* hero car */}
          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-12 lg:mt-16"
          >
            <div className="absolute inset-x-0 -bottom-10 h-40 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
            <div className="absolute -inset-x-10 top-1/2 -translate-y-1/2 h-[60%] bg-electric/20 blur-[120px]" />
            <img
              src={heroImg}
              alt="BMW M8 in a futuristic showroom with electric blue lighting"
              width={1920}
              height={1088}
              className="relative w-full rounded-2xl border border-border/60 shadow-elevated"
            />
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="relative py-32 px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="About BMW"
            title="Bavarian engineering, global obsession."
            description="Founded in 1916, BMW is a German luxury automobile manufacturer headquartered in Munich, operating in over 140 countries with premium vehicles, motorcycles and mobility solutions."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-16">
            {[
              { icon: Trophy, title: "Vehicle Sales", body: "Luxury passenger vehicles, electric vehicles, M-Series performance, and a complete SUV lineup." },
              { icon: Zap, title: "Financial Services", body: "Vehicle financing, premium leasing solutions and integrated insurance products worldwide." },
              { icon: Wrench, title: "After-Sales", body: "Genuine BMW parts, certified maintenance, service contracts and extended warranties." },
              { icon: Cpu, title: "Digital Mobility", body: "ConnectedDrive ecosystem, BMW App services and subscription-based digital features." },
            ].map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group glass rounded-2xl p-6 hover-lift relative overflow-hidden"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-electric/10 blur-3xl group-hover:bg-electric/30 transition-all duration-500" />
                <c.icon className="text-electric mb-4" size={28} />
                <h3 className="text-lg font-semibold mb-2">{c.title}</h3>
                <p className="text-sm text-muted-foreground">{c.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY QUOTES */}
      <section className="relative py-32 px-6">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeader eyebrow="Philosophy" title="Words that engineer feeling." />
          <div className="grid gap-6 md:grid-cols-2 mt-12">
            {[
              "The ultimate driving machine.",
              "Innovation begins where comfort zones end.",
              "Luxury is not a privilege. It is an experience.",
              "Performance is measured in emotion.",
            ].map((q, i) => (
              <motion.blockquote
                key={q}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="glass-strong rounded-2xl p-8 md:p-10 relative neon-border hover-lift"
              >
                <Sparkles className="text-electric mb-4" size={20} />
                <p className="text-2xl md:text-3xl font-display font-medium leading-snug">
                  &ldquo;{q}&rdquo;
                </p>
                <div className="mt-4 text-xs font-mono tracking-widest text-muted-foreground">
                  / BMW DOCTRINE — {String(i + 1).padStart(2, "0")}
                </div>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative py-32 px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="By the numbers" title="A century in motion." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-12">
            {[
              { v: 140, suffix: "+", label: "Countries Served", icon: Globe2 },
              { v: 2500000, suffix: "+", label: "Vehicles Sold Annually", icon: Gauge },
              { v: 108, suffix: "+", label: "Years of Engineering", icon: Trophy },
              { v: 12000000, suffix: "+", label: "Global Customers", icon: Sparkles },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass rounded-2xl p-8 text-center relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-electric/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <s.icon className="text-electric mx-auto mb-4" size={28} />
                <div className="text-4xl md:text-5xl font-display font-bold text-gradient-electric">
                  <Counter to={s.v} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-xs font-mono tracking-widest text-muted-foreground uppercase">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="relative py-32 px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Timeline" title="From aircraft engines to autonomous futures." />

          <div className="relative mt-16 overflow-x-auto pb-6">
            <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric to-transparent" />
            <div className="relative flex gap-6 min-w-max px-4">
              {[
                { year: "1916", title: "Foundation", body: "BMW founded in Munich, originally producing aircraft engines." },
                { year: "1928", title: "First Automobile", body: "BMW enters automotive history with its first passenger car." },
                { year: "1972", title: "BMW M Division", body: "Motorsport division launched — performance becomes a brand." },
                { year: "2013", title: "Electric Mobility", body: "i-Series launches; BMW commits to electric and hybrid platforms." },
                { year: "2030+", title: "Autonomous Future", body: "Neue Klasse and Vision concepts redefine driving and intelligence." },
              ].map((t, i) => (
                <motion.div
                  key={t.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="w-72 shrink-0"
                >
                  <div className="glass rounded-2xl p-6 relative hover-lift">
                    <div className="font-display text-3xl font-bold text-gradient-electric">{t.year}</div>
                    <h3 className="mt-1 font-semibold">{t.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{t.body}</p>
                  </div>
                  <div className="mt-4 flex justify-center">
                    <div className="h-3 w-3 rounded-full bg-electric glow-sm" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 px-6">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative glass-strong rounded-3xl p-12 md:p-16 text-center overflow-hidden neon-border"
          >
            <div className="absolute -inset-x-20 -top-20 h-80 bg-electric/20 blur-[100px]" />
            <Sparkles className="text-electric mx-auto mb-6" size={32} />
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
              Your next machine is waiting.
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Step into the showroom of tomorrow. Configure, compare and discover the BMW built for you.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/price-range" className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-7 py-3.5 text-sm font-semibold text-primary-foreground glow">
                See Pricing <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold glass">
                Contact a Specialist
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
