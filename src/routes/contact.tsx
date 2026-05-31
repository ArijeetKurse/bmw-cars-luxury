import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { z } from "zod";
import { Mail, Phone, MapPin, Send, Globe2 } from "lucide-react";
import { SectionHeader } from "@/components/Section";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact BMW — Get in Touch" },
      { name: "description", content: "Contact BMW. Reach out to a specialist or explore BMW's global presence — headquarters, manufacturing plants and markets." },
      { property: "og:title", content: "Contact BMW" },
      { property: "og:description", content: "Reach BMW worldwide." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(80),
  email: z.string().trim().email("Invalid email").max(160),
  phone: z.string().trim().min(4, "Phone too short").max(40),
  message: z.string().trim().min(5, "Message too short").max(1000),
});

const LOCATIONS = [
  { city: "Munich", country: "Germany", role: "Global HQ", x: 52, y: 30 },
  { city: "Spartanburg", country: "USA", role: "Plant", x: 22, y: 42 },
  { city: "Shenyang", country: "China", role: "Plant", x: 78, y: 38 },
  { city: "Rosslyn", country: "South Africa", role: "Plant", x: 56, y: 72 },
  { city: "Chennai", country: "India", role: "Market", x: 70, y: 52 },
  { city: "São Paulo", country: "Brazil", role: "Market", x: 33, y: 70 },
];

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSent(true);
  };

  return (
    <div className="px-6 pb-20">
      <div className="mx-auto max-w-7xl pt-12">
        <SectionHeader
          eyebrow="Contact"
          title="Reach the future of mobility."
          description="Get in touch with a BMW specialist, or explore our global presence across plants and markets."
        />

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={submit}
            className="glass-strong rounded-2xl p-8 neon-border space-y-5"
          >
            <div>
              <label className="text-xs font-mono tracking-widest text-electric uppercase">Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                maxLength={80}
                className="mt-2 w-full bg-input/60 rounded-lg px-4 py-3 border border-border focus:border-electric focus:outline-none transition"
              />
              {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-mono tracking-widest text-electric uppercase">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  maxLength={160}
                  className="mt-2 w-full bg-input/60 rounded-lg px-4 py-3 border border-border focus:border-electric focus:outline-none transition"
                />
                {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
              </div>
              <div>
                <label className="text-xs font-mono tracking-widest text-electric uppercase">Phone</label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  maxLength={40}
                  className="mt-2 w-full bg-input/60 rounded-lg px-4 py-3 border border-border focus:border-electric focus:outline-none transition"
                />
                {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
              </div>
            </div>
            <div>
              <label className="text-xs font-mono tracking-widest text-electric uppercase">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                maxLength={1000}
                rows={5}
                className="mt-2 w-full bg-input/60 rounded-lg px-4 py-3 border border-border focus:border-electric focus:outline-none transition resize-none"
              />
              {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
            </div>
            <button
              type="submit"
              disabled={sent}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-electric py-3.5 text-sm font-semibold text-primary-foreground glow-sm shine-on-hover disabled:opacity-60"
            >
              {sent ? "Message Sent" : <>Send Message <Send size={16} /></>}
            </button>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border/40">
              <Info icon={Mail} label="info@bmw.com" />
              <Info icon={Phone} label="+49 89 1250" />
              <Info icon={MapPin} label="Munich, DE" />
            </div>
          </motion.form>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4 text-electric">
              <Globe2 size={18} />
              <h3 className="font-display text-xl font-bold">Global Presence</h3>
            </div>

            <div className="relative aspect-[2/1] rounded-xl overflow-hidden bg-background/60 grid-bg">
              {/* Simple stylized world map */}
              <svg viewBox="0 0 200 100" className="absolute inset-0 w-full h-full opacity-30">
                <path d="M20,40 Q40,30 60,40 T100,38 T140,42 T180,40 L180,60 Q160,70 140,60 T100,62 T60,60 T20,60 Z" fill="oklch(0.72 0.18 230 / 0.2)" stroke="oklch(0.72 0.18 230 / 0.5)" strokeWidth="0.3" />
              </svg>

              {LOCATIONS.map((l, i) => (
                <motion.div
                  key={l.city}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="absolute group"
                  style={{ left: `${l.x}%`, top: `${l.y}%` }}
                >
                  <div className="relative -translate-x-1/2 -translate-y-1/2">
                    <div className="h-3 w-3 rounded-full bg-electric glow-sm animate-pulse-glow" />
                    <div className="absolute left-1/2 -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100 transition pointer-events-none">
                      <div className="glass rounded px-2 py-1 text-xs whitespace-nowrap">
                        <div className="font-semibold">{l.city}</div>
                        <div className="text-electric text-[10px]">{l.role}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-5">
              {LOCATIONS.map((l) => (
                <div key={l.city} className="text-xs glass rounded-lg p-3">
                  <div className="font-semibold">{l.city}</div>
                  <div className="text-muted-foreground">{l.country}</div>
                  <div className="text-electric text-[10px] font-mono mt-1 uppercase">{l.role}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Info({ icon: Icon, label }: { icon: typeof Mail; label: string }) {
  return (
    <div className="text-center">
      <Icon className="text-electric mx-auto mb-1" size={16} />
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}
