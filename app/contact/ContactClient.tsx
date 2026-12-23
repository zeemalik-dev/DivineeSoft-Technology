"use client";

import { useState } from "react";
import {
  Send,
  CheckCircle,
  AlertCircle,
  Mail,
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import CalInline from "@/components/CalInline";
import PageHero from "@/components/ui/PageHero";

const SERVICES = [
  "Mobile App Development",
  "Web Development",
  "SaaS Product Development",
  "AI Development & Automation",
  "Cloud Solutions & DevOps",
  "SEO & Digital Marketing",
  "Not sure yet",
];

const BUDGETS = ["Under $10K", "$10K – $25K", "$25K – $50K", "$50K+", "Not sure yet"];
const TIMELINES = ["ASAP", "Within 1–3 months", "3+ months", "Just exploring"];

const NEXT_STEPS = [
  { title: "We reply within 24 hours", desc: "A real engineer reads your brief, not a bot or a sales rep." },
  { title: "Free 30-min strategy call", desc: "We clarify scope, recommend a stack, and flag risks early." },
  { title: "Proposal & timeline", desc: "A clear scope, milestones, and price you can plan around." },
];

type Form = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
};

const EMPTY: Form = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  timeline: "",
  message: "",
};

export default function ContactClient() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [open, setOpen] = useState(false);

  const set = (k: keyof Form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<keyof Form, string>> = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Please enter a valid email";
    if (!form.service) e.service = "Please choose a service";
    if (form.message.trim().length < 10) e.message = "Tell us a little more (at least 10 characters)";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");

      setStatus("success");
      setOpen(true);
      setForm(EMPTY);
      setTimeout(() => {
        setOpen(false);
        setStatus("idle");
      }, 4000);
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <main className="min-h-screen bg-background">
        <PageHero
          breadcrumbs={[{ label: "Contact" }]}
          eyebrow="Replies within 24 hours"
          title={
            <>
              Let&apos;s build something{" "}
              <span className="bg-gradient-to-r from-primary via-blue-400 to-[#34E3A0] bg-clip-text text-transparent">
                worth launching.
              </span>
            </>
          }
          subtitle="Tell us about your idea, your product, or the problem you need solved. You'll hear back from an engineer, not a sales script."
        />

        <section className="py-16 md:py-20">
          <div className="container mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            {/* Left: info + next steps */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-6"
            >
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0636B8] via-primary to-[#0B1E66] p-8 text-white shadow-2xl shadow-primary/25">
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/15" />
                <h2 className="mb-6 text-xl font-bold">Reach us directly</h2>
                <div className="space-y-5">
                  <InfoItem icon={<Mail size={18} />} title="Email" value="info@divineesoft.com" link="mailto:info@divineesoft.com" />
                  <InfoItem icon={<Phone size={18} />} title="Phone" value="+92 314 6256754" link="tel:+923146256754" />
                  <InfoItem icon={<MessageCircle size={18} />} title="WhatsApp" value="Chat with our team" link="https://wa.me/+923146256754" external />
                  <InfoItem icon={<MapPin size={18} />} title="Studio" value="Lahore, Pakistan · Serving US, UK & MENA" />
                  <InfoItem icon={<Clock size={18} />} title="Response time" value="Within 24 hours" />
                </div>
              </div>

              <div className="rounded-3xl border border-border bg-card p-8">
                <h2 className="mb-6 text-lg font-bold text-foreground">What happens next</h2>
                <ol className="relative space-y-6 border-l-2 border-dashed border-primary/30 pl-7">
                  {NEXT_STEPS.map((s, i) => (
                    <li key={s.title} className="relative">
                      <span className="absolute -left-[2.35rem] flex h-7 w-7 items-center justify-center rounded-full bg-primary font-terminal text-xs font-bold text-white ring-4 ring-card">
                        {i + 1}
                      </span>
                      <h3 className="font-semibold text-foreground">{s.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
                    </li>
                  ))}
                </ol>
                <div className="mt-7 flex items-center gap-2 rounded-xl bg-muted/60 px-4 py-3 text-xs font-medium text-muted-foreground">
                  <ShieldCheck size={16} className="shrink-0 text-[#34E3A0]" />
                  Your idea stays confidential. We sign an NDA on request.
                </div>
              </div>
            </motion.aside>

            {/* Right: form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-3xl border border-border bg-card p-6 shadow-xl shadow-black/5 sm:p-10"
            >
              <h2 className="mb-1 text-2xl font-extrabold tracking-tight text-foreground">Tell us about your project</h2>
              <p className="mb-8 text-sm text-muted-foreground">
                Fields marked <span className="text-primary">*</span> are required. It takes about 2 minutes.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Your name" required error={errors.name}>
                    <input
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      autoComplete="name"
                      placeholder="Jane Smith"
                      className={inputCls(!!errors.name)}
                    />
                  </Field>
                  <Field label="Work email" required error={errors.email}>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                      autoComplete="email"
                      placeholder="jane@company.com"
                      className={inputCls(!!errors.email)}
                    />
                  </Field>
                  <Field label="Phone / WhatsApp">
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      autoComplete="tel"
                      placeholder="+1 555 000 0000"
                      className={inputCls(false)}
                    />
                  </Field>
                  <Field label="Company">
                    <input
                      value={form.company}
                      onChange={(e) => set("company", e.target.value)}
                      autoComplete="organization"
                      placeholder="Company or project name"
                      className={inputCls(false)}
                    />
                  </Field>
                </div>

                <Field group label="What do you need?" required error={errors.service}>
                  <ChipGroup options={SERVICES} value={form.service} onChange={(v) => set("service", v)} />
                </Field>

                <div className="grid gap-6 md:grid-cols-2">
                  <Field group label="Estimated budget">
                    <ChipGroup options={BUDGETS} value={form.budget} onChange={(v) => set("budget", v)} />
                  </Field>
                  <Field group label="When do you want to start?">
                    <ChipGroup options={TIMELINES} value={form.timeline} onChange={(v) => set("timeline", v)} />
                  </Field>
                </div>

                <Field label="Project details" required error={errors.message}>
                  <textarea
                    rows={6}
                    value={form.message}
                    onChange={(e) => set("message", e.target.value)}
                    placeholder="What are you building, who is it for, and what does success look like?"
                    className={`${inputCls(!!errors.message)} h-auto resize-none py-3`}
                  />
                </Field>

                {status === "error" && (
                  <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400">
                    <AlertCircle size={16} />
                    Something went wrong sending your message. Please try again or email info@divineesoft.com.
                  </div>
                )}

                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="group inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-blue-600 px-8 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/40 disabled:opacity-70 sm:w-auto"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        Send my project brief
                        <Send size={16} className="transition-transform group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                  <p className="text-xs text-muted-foreground">No spam. We only use your details to reply.</p>
                </div>
              </form>
            </motion.div>
          </div>
        </section>

        <CalInline />
      </main>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md text-center">
          <DialogHeader>
            <DialogTitle className="flex flex-col items-center gap-4">
              <CheckCircle size={52} className="text-[#34E3A0]" />
              Message sent!
            </DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground">
            Thanks for reaching out. Check your inbox for a confirmation; we&apos;ll reply within 24 hours.
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}

const inputCls = (err: boolean) =>
  `h-12 w-full rounded-xl border bg-background px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:ring-4 ${
    err ? "border-red-500 focus:ring-red-500/15" : "border-input focus:border-primary focus:ring-primary/15"
  }`;

function Field({
  label,
  required,
  error,
  group,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  group?: boolean;
  children: React.ReactNode;
}) {
  const Wrapper = group ? "div" : "label";
  return (
    <Wrapper className="block" {...(group ? { role: "group", "aria-label": label } : {})}>
      <span className="mb-2 block text-sm font-semibold text-foreground">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      {children}
      {error && (
        <span className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-500">
          <AlertCircle size={12} /> {error}
        </span>
      )}
    </Wrapper>
  );
}

function ChipGroup({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup">
      {options.map((o) => {
        const active = value === o;
        return (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(active ? "" : o)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
              active
                ? "border-primary bg-primary text-white shadow-md shadow-primary/25"
                : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

function InfoItem({
  icon,
  title,
  value,
  link,
  external,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  link?: string;
  external?: boolean;
}) {
  const content = (
    <div className="flex items-start gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#34E3A0]">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-white/60">{title}</p>
        <p className="break-words font-semibold text-white [overflow-wrap:anywhere]">{value}</p>
      </div>
    </div>
  );
  return link ? (
    <a
      href={link}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="block rounded-xl transition-opacity hover:opacity-85"
    >
      {content}
    </a>
  ) : (
    content
  );
}
