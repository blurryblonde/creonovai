// src/App.tsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ClipboardList,
  Inbox,
  LineChart,
  Moon,
  Play,
  RefreshCw,
  Sparkles,
  Sun,
  Workflow,
  Zap,
} from "lucide-react";

type Page = "home" | "demo";

const CALENDLY = "https://calendly.com/creonovai/30min";

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const scrollToForm = () => {
    if (page !== "home") {
      setPage("home");
      window.setTimeout(() => {
        document.getElementById("try-it-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 550);
      return;
    }
    document.getElementById("try-it-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#fff7eb] text-slate-950 dark:bg-[#070A12] dark:text-slate-50">
      <GlobalStyles />
      <LavaAura />

      {/* Top Nav */}
      <div className="relative z-10">
        <nav className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between">
          <button
            onClick={() => { setPage("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="group flex items-center gap-3"
            aria-label="Go home"
          >
            <LogoMark />
            <div className="text-left">
              <div className="tracking-[0.28em] text-sm font-semibold">CREO NOVAI</div>
            </div>
          </button>

          <div className="hidden md:flex items-center gap-3">
            <GhostPill onClick={() => setPage("demo")} icon={<Play className="h-4 w-4" />}>
              Try the demo
            </GhostPill>
            <button
              onClick={() => setDark((v) => !v)}
              className="ml-2 rounded-full border border-white/25 dark:border-white/10 bg-white/70 dark:bg-white/10 backdrop-blur px-3 py-2 text-sm shadow-sm hover:shadow transition"
              aria-label="Toggle dark mode"
            >
              <span className="inline-flex items-center gap-2">
                {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                <span className="hidden sm:inline">{dark ? "Light" : "Dark"}</span>
              </span>
            </button>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setDark((v) => !v)}
              className="rounded-full border border-white/25 dark:border-white/10 bg-white/70 dark:bg-white/10 backdrop-blur px-3 py-2 text-sm shadow-sm"
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <MagneticButton
              onClick={() => setPage("demo")}
              className="bg-black text-white dark:bg-white dark:text-black"
            >
              Try the demo <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </nav>
      </div>

      <AnimatePresence mode="wait">
        {page === "home" && (
          <motion.main
            key="home"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45 }}
            className="relative z-10"
          >
            <HomePage onReview={scrollToForm} />
          </motion.main>
        )}

        {page === "demo" && (
          <motion.main
            key="demo"
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.45 }}
            className="relative z-10"
          >
            <DemoPage onBack={() => setPage("home")} onReview={scrollToForm} />
          </motion.main>
        )}
      </AnimatePresence>

      <footer className="relative z-10 border-t border-white/25 dark:border-white/10 bg-white/45 dark:bg-white/[0.05] backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <LogoMark small />
            <div className="text-sm tracking-[0.25em] opacity-80">CREO NOVAI</div>
          </div>
          <div className="text-sm opacity-80 text-slate-800 dark:text-slate-200 text-center">
            You focus on the big picture. Your assistant handles the details.
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ---------------------------------------------
   HOME PAGE
--------------------------------------------- */
function HomePage({ onReview }: { onReview: () => void }) {
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleInquirySubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus("sending");
    const form = event.currentTarget;
    const formData = new FormData(form);
    try {
      const response = await fetch("https://formsubmit.co/ajax/creonovai@gmail.com", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      const result = await response.json();
      if (!response.ok || result.success === "false" || result.success === false) {
        throw new Error("Submission failed");
      }
      setFormStatus("success");
      form.reset();
    } catch {
      setFormStatus("error");
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pt-10 pb-8">
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/50 dark:border-white/12 bg-white/75 dark:bg-white/[0.08] backdrop-blur px-3 py-1.5 text-xs shadow-sm"
          >
            <Sparkles className="h-4 w-4" />
            AI assistants & workflow automation
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.65 }}
            className="text-5xl md:text-6xl font-semibold leading-[1.02]"
          >
            Intelligence that
            <br />
            <span className="bg-gradient-to-r from-orange-500 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
              Works for You.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.6 }}
            className="max-w-2xl text-lg text-slate-800/90 dark:text-slate-100/85"
          >
            Imagine having a capable assistant ready whenever your business needs it — handling routine requests, keeping tasks moving and bringing you in only when a human decision matters. We build AI assistants and connected workflows that give you time, breathing room and freedom to focus on what matters.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.18, duration: 0.6 }}
            className="flex flex-wrap gap-3 items-center"
          >
            <MagneticButton onClick={onReview} className="bg-black text-white dark:bg-white dark:text-black">
              See what AI can do <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <a href={CALENDLY} target="_blank" rel="noreferrer" className="text-sm underline opacity-80 hover:opacity-100">
              or book a time to talk
            </a>
          </motion.div>
        </div>
      </section>

      {/* Ticker */}
      <MarqueeLine />

      {/* Problem + value */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="grid lg:grid-cols-3 gap-6">
          <GlassCard className="lg:col-span-2 p-6">
            <div className="text-sm uppercase tracking-wider opacity-70">The problem</div>
            <h2 className="text-2xl font-semibold mt-1">
              It’s the little things that add up.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-800/85 dark:text-slate-100/80">
              Running a business comes with a thousand small tasks. When they all need your attention, the work that actually moves your business forward gets pushed aside.
            </p>
            <div className="mt-5 grid md:grid-cols-2 gap-3">
              <MiniOutcome icon={<Inbox className="h-4 w-4" />} title="Missed opportunities" copy="Inquiries go unanswered, leads get forgotten and follow-ups fall through the cracks." />
              <MiniOutcome icon={<ClipboardList className="h-4 w-4" />} title="Endless admin" copy="Scheduling, data entry, emails and repetitive tasks eat into your day." />
              <MiniOutcome icon={<Workflow className="h-4 w-4" />} title="Disconnected tools" copy="You’re constantly switching between apps, copying information and trying to keep everything organized." />
              <MiniOutcome icon={<RefreshCw className="h-4 w-4" />} title="The never-ending to-do list" copy="Small tasks keep piling up, leaving less time for customers, growth and the work you actually want to do." />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="text-sm uppercase tracking-wider opacity-70">The real return</div>
            <h3 className="mt-1 text-xl font-semibold">
              Your time.
            </h3>
            <p className="mt-3 text-sm text-slate-800/85 dark:text-slate-100/80">
              Your AI assistant handles repetitive tasks, organizes incoming requests, prepares follow-ups and keeps workflows moving — giving you more time to focus on the work, people and opportunities that matter.
            </p>
            <div className="mt-5">
              <MagneticButton onClick={onReview} className="w-full bg-black text-white dark:bg-white dark:text-black">
                Explore the workflow <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </GlassCard>
        </div>

        {/* Where we make an impact + process */}
        <div className="mt-10 grid lg:grid-cols-3 gap-6">
          <GlassCard className="lg:col-span-2 p-6">
            <div className="text-sm uppercase tracking-wider opacity-70">Four ways we create value</div>
            <div className="mt-5 grid md:grid-cols-2 gap-4">
              <OfferCard
                icon={<Zap className="h-5 w-5" />}
                title="Get your time back"
                copy="Automate repetitive admin, follow-ups, scheduling, data entry and everyday tasks."
              />
              <OfferCard
                icon={<Workflow className="h-5 w-5" />}
                title="Reduce operating costs"
                copy="Reduce manual workload, unnecessary processes and the time spent switching between tools."
              />
              <OfferCard
                icon={<Sparkles className="h-5 w-5" />}
                title="Create more opportunities"
                copy="Improve customer follow-through, streamline marketing and help your business capture opportunities."
              />
              <OfferCard
                icon={<LineChart className="h-5 w-5" />}
                title="Work smarter"
                copy="Connect your tools, build intelligent assistants and create systems that work together."
              />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="text-sm uppercase tracking-wider opacity-70">How it works</div>
            <div className="mt-4 space-y-4 text-sm text-slate-800/85 dark:text-slate-100/80">
              <StepLine n="01" title="Understand your workflow" copy="We find the tasks slowing your team down." />
              <StepLine n="02" title="Design the right system" copy="We design around your goals and existing tools." />
              <StepLine n="03" title="Launch and refine" copy="We test, refine and improve the system with you." />
            </div>
          </GlassCard>
        </div>

        {/* Send an inquiry */}
        <div className="mt-12" id="try-it-form">
          <GlassCard className="p-6 md:p-8">
            <div className="flex items-end justify-between gap-3 flex-wrap">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/35 dark:border-white/12 bg-white/70 dark:bg-white/[0.08] backdrop-blur px-3 py-1.5 text-xs shadow-sm">
                  Designed around your business
                </div>
                <h3 className="mt-3 text-3xl font-semibold">Ready for more breathing room?</h3>
                <p className="mt-1 text-slate-800/85 dark:text-slate-100/80">
                  Tell us what keeps pulling you away from the work you actually want to do.
                </p>
              </div>
            </div>

            {formStatus === "success" ? (
              <div role="status" className="mt-6 rounded-2xl border border-emerald-400/40 bg-emerald-50/80 dark:bg-emerald-400/10 p-6">
                <div className="text-lg font-semibold">Thank you for reaching out.</div>
                <p className="mt-1 text-sm text-slate-800/85 dark:text-slate-100/80">Your message has been sent. We’ll be in touch soon.</p>
                <button type="button" onClick={() => setFormStatus("idle")} className="mt-4 text-sm underline">Send another inquiry</button>
              </div>
            ) : (
            <form
              onSubmit={handleInquirySubmit}
              className="mt-6 grid md:grid-cols-2 gap-4"
            >
              <input type="hidden" name="_subject" value="New Creo Novai website inquiry" />
              <input type="hidden" name="_template" value="table" />
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
              <label className="block text-sm">
                <span className="mb-2 block opacity-80">Name</span>
                <input name="name" type="text" autoComplete="name" required className="w-full rounded-2xl border border-slate-300/80 dark:border-white/25 bg-white dark:bg-white/20 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-white/75 backdrop-blur px-4 py-3 outline-none focus:ring-2 focus:ring-sky-400/60 focus:border-sky-400 dark:focus:border-sky-300" />
              </label>
              <label className="block text-sm">
                <span className="mb-2 block opacity-80">Email</span>
                <input name="email" type="email" autoComplete="email" required className="w-full rounded-2xl border border-slate-300/80 dark:border-white/25 bg-white dark:bg-white/20 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-white/75 backdrop-blur px-4 py-3 outline-none focus:ring-2 focus:ring-sky-400/60 focus:border-sky-400 dark:focus:border-sky-300" />
              </label>
              <label className="block text-sm">
                <span className="mb-2 block opacity-80">Phone</span>
                <input name="phone" type="tel" autoComplete="tel" required className="w-full rounded-2xl border border-slate-300/80 dark:border-white/25 bg-white dark:bg-white/20 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-white/75 backdrop-blur px-4 py-3 outline-none focus:ring-2 focus:ring-sky-400/60 focus:border-sky-400 dark:focus:border-sky-300" />
              </label>
              <label className="block text-sm">
                <span className="mb-2 block opacity-80">Business name</span>
                <input name="business" type="text" autoComplete="organization" required className="w-full rounded-2xl border border-slate-300/80 dark:border-white/25 bg-white dark:bg-white/20 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-white/75 backdrop-blur px-4 py-3 outline-none focus:ring-2 focus:ring-sky-400/60 focus:border-sky-400 dark:focus:border-sky-300" />
              </label>
              <label className="block text-sm md:col-span-2">
                <span className="mb-2 block opacity-80">What takes up too much time in your business right now?</span>
                <textarea name="timeConsumingTasks" rows={4} required className="w-full rounded-2xl border border-slate-300/80 dark:border-white/25 bg-white dark:bg-white/20 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-white/75 backdrop-blur px-4 py-3 outline-none focus:ring-2 focus:ring-sky-400/60 focus:border-sky-400 dark:focus:border-sky-300 resize-y" />
              </label>
              <div className="md:col-span-2">
                <MagneticButton type="submit" className="bg-black text-white dark:bg-white dark:text-black">
                  {formStatus === "sending" ? "Sending..." : "Send it"} <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                {formStatus === "error" && <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-300">We couldn’t send your message. Please try again or book a time to talk.</p>}
                <p className="mt-2 text-xs opacity-65">Tell us what you'd hand off to an AI assistant.</p>
              </div>
            </form>
            )}
          </GlassCard>
        </div>

        {/* Final CTA */}
        <div className="mt-8 rounded-3xl border border-white/35 dark:border-white/12 bg-white/70 dark:bg-white/[0.08] backdrop-blur p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-xl font-semibold">Your business keeps moving. You get more room to live.</div>
          </div>
          <MagneticButton onClick={onReview} className="bg-black text-white dark:bg-white dark:text-black">
            Explore the workflow <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </section>
    </>
  );
}

/* ---------------------------------------------
   DEMO PAGE
--------------------------------------------- */
/* ---------------------------------------------
   DEMO PAGE
--------------------------------------------- */
function DemoPage({ onBack, onReview }: { onBack: () => void; onReview: () => void }) {
  const [activeTab, setActiveTab] = useState("Overview");
  const [message, setMessage] = useState("");
  const [sentMessages, setSentMessages] = useState<string[]>([]);
  const [showAllActivity, setShowAllActivity] = useState(false);

  const navItems = [
    { label: "Overview", icon: <LineChart className="h-4 w-4" /> },
    { label: "Inbox", icon: <Inbox className="h-4 w-4" />, count: "3" },
    { label: "Follow-ups", icon: <RefreshCw className="h-4 w-4" />, count: "2" },
    { label: "Workflows", icon: <Workflow className="h-4 w-4" /> },
    { label: "Activity", icon: <ClipboardList className="h-4 w-4" /> },
  ];

  const activities = [
    ["09:42 AM", "New inquiry organized", "Lead details captured and added to the sample pipeline.", "green"],
    ["09:18 AM", "Follow-up drafted", "A response is ready for your review before sending.", "blue"],
    ["Yesterday", "Calendar request received", "Meeting details collected and awaiting confirmation.", "orange"],
  ];

  const sendMessage = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const clean = message.trim();
    if (!clean) return;
    setSentMessages((items) => [...items, clean]);
    setMessage("");
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 md:px-6 pt-5 pb-16">
      <div className="mb-4 flex items-center justify-between">
        <button onClick={onBack} className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-950 transition">
          <ChevronLeft className="h-4 w-4" /> Back to Creo
        </button>
        <span className="text-xs text-slate-500">Interactive product preview · sample data</span>
      </div>

      <div className="overflow-hidden rounded-[28px] border border-[#e8e2d7] bg-[#fffdf9] text-[#26343a] shadow-[0_28px_90px_rgba(54,45,30,0.12)]">
        <div className="flex min-h-[760px] flex-col md:flex-row">
          <aside className="w-full border-b border-[#eee8de] bg-[#fbf7ef] p-4 md:w-[228px] md:border-b-0 md:border-r md:p-5">
            <div className="flex items-center gap-3 px-1">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#263b3d] text-[#fff7eb] shadow-sm">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[15px] font-bold tracking-[0.22em]">NOVAI</div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-[#8b918b]">by Creo</div>
              </div>
            </div>

            <div className="mt-8 hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9b9a90] md:block">Workspace</div>
            <nav className="mt-3 flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => setActiveTab(item.label)}
                  className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition md:w-full ${activeTab === item.label ? "bg-white font-semibold text-[#263b3d] shadow-[0_2px_10px_rgba(50,45,35,0.06)]" : "text-[#747b78] hover:bg-white/70 hover:text-[#263b3d]"}`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.count && <span className="ml-auto rounded-full bg-[#f4e7d5] px-2 py-0.5 text-[10px] font-semibold text-[#9b6b35]">{item.count}</span>}
                </button>
              ))}
            </nav>

            <div className="mt-8 hidden rounded-2xl border border-[#e9e1d4] bg-white/70 p-3 md:block">
              <div className="flex items-center gap-2 text-xs font-semibold"><span className="h-2 w-2 rounded-full bg-[#55ad82]" /> Assistant online</div>
              <p className="mt-2 text-[11px] leading-relaxed text-[#858b86]">Your workspace is ready. NOVAI will flag anything that needs your attention.</p>
            </div>

            <div className="mt-8 hidden border-t border-[#e8e2d7] pt-4 md:block">
              <button onClick={onReview} className="text-xs font-medium text-[#6c7772] hover:text-[#263b3d]">Talk to Creo <ArrowRight className="ml-1 inline h-3 w-3" /></button>
            </div>
          </aside>

          <main className="min-w-0 flex-1 p-4 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-[#99998f]">THURSDAY · YOUR WORKSPACE</div>
                <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#26343a] md:text-[30px]">{activeTab === "Overview" ? "Good morning." : activeTab}</h1>
                <p className="mt-1 text-sm text-[#858b86]">{activeTab === "Overview" ? "Here’s what’s moving in your business today." : `A clear view of your ${activeTab.toLowerCase()}.`}</p>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-[#e8e5dc] bg-white px-3 py-2 text-xs text-[#68736e]">
                <span className="h-2 w-2 rounded-full bg-[#55ad82]" /> All systems ready
              </div>
            </div>

            {activeTab === "Overview" ? (
              <>
                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-[#eee8de] bg-white p-4">
                    <div className="text-xs text-[#8b918b]">Handled today</div><div className="mt-2 text-3xl font-semibold tracking-tight">12</div><div className="mt-1 text-[11px] text-[#55a17b]">Tasks organized</div>
                  </div>
                  <div className="rounded-2xl border border-[#eee8de] bg-white p-4">
                    <div className="text-xs text-[#8b918b]">Your time protected</div><div className="mt-2 text-3xl font-semibold tracking-tight">2.4h</div><div className="mt-1 text-[11px] text-[#559fc0]">Estimated · sample</div>
                  </div>
                  <div className="rounded-2xl border border-[#eee8de] bg-white p-4">
                    <div className="text-xs text-[#8b918b]">Needs your review</div><div className="mt-2 text-3xl font-semibold tracking-tight">3</div><div className="mt-1 text-[11px] text-[#c58a48]">You stay in control</div>
                  </div>
                </div>

                <div className="mt-5 grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
                  <section className="rounded-2xl border border-[#eee8de] bg-white p-5">
                    <div className="flex items-center justify-between gap-2">
                      <div><h2 className="text-sm font-semibold">Today’s activity</h2><p className="mt-1 text-xs text-[#92968f]">A quiet pulse on what’s getting done</p></div>
                      <button onClick={() => setActiveTab("Activity")} className="text-xs font-medium text-[#559fc0]">View all</button>
                    </div>
                    <div className="mt-5 space-y-4">
                      {activities.slice(0, showAllActivity ? 3 : 2).map(([time, title, detail, tone]) => (
                        <div key={title} className="flex gap-3">
                          <div className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${tone === "green" ? "bg-[#55ad82]" : tone === "blue" ? "bg-[#75bddd]" : "bg-[#e5a45c]"}`} />
                          <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-2"><div className="text-sm font-medium">{title}</div><div className="text-[10px] text-[#a0a198]">{time}</div></div><p className="mt-1 text-xs leading-relaxed text-[#8b918b]">{detail}</p></div>
                        </div>
                      ))}
                    </div>
                    <button onClick={() => setShowAllActivity((v) => !v)} className="mt-5 text-xs font-medium text-[#559fc0]">{showAllActivity ? "Show less" : "Show more activity"}</button>
                  </section>

                  <section className="rounded-2xl border border-[#eee8de] bg-[#f8f5ee] p-5">
                    <div className="flex items-center justify-between"><div><h2 className="text-sm font-semibold">A note from NOVAI</h2><p className="mt-1 text-xs text-[#92968f]">Your assistant’s daily brief</p></div><Sparkles className="h-4 w-4 text-[#d9954d]" /></div>
                    <div className="mt-5 rounded-xl border border-[#eee7dc] bg-white p-4">
                      <p className="text-sm leading-relaxed text-[#58635f]">Your new inquiries have been sorted and two follow-ups are ready to review. One calendar request still needs your confirmation.</p>
                      <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#559a76]"><span className="h-1.5 w-1.5 rounded-full bg-[#55ad82]" /> Nothing urgent is waiting.</div>
                    </div>
                    <button onClick={() => setActiveTab("Inbox")} className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#263b3d]">Open your inbox <ArrowRight className="h-3 w-3" /></button>
                  </section>
                </div>
              </>
            ) : (
              <section className="mt-7 rounded-2xl border border-[#eee8de] bg-white p-5">
                <div className="flex items-center justify-between gap-3"><div><h2 className="text-sm font-semibold">{activeTab} at a glance</h2><p className="mt-1 text-xs text-[#92968f]">Example workspace content · not connected to live accounts</p></div><span className="rounded-full bg-[#e8f3ec] px-2.5 py-1 text-[10px] font-semibold text-[#4c9670]">Preview</span></div>
                {activeTab === "Inbox" && <div className="mt-5 space-y-3">{[["Website inquiry","A new customer asked about your services.","Needs reply"],["Appointment request","A customer requested a time next week.","Review"],["New lead","Contact details captured from your website.","Organized"]].map(([title,desc,status]) => <div key={title} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#f0ece4] p-4"><div><div className="text-sm font-medium">{title}</div><div className="mt-1 text-xs text-[#8b918b]">{desc}</div></div><span className="rounded-full bg-[#f7efe3] px-3 py-1 text-[10px] text-[#a87842]">{status}</span></div>)}</div>}
                {activeTab === "Follow-ups" && <div className="mt-5 space-y-3">{[["Reply to website inquiry","Draft prepared · awaiting your approval"],["Confirm appointment","Suggested response ready for review"]].map(([title,desc]) => <div key={title} className="flex items-center justify-between gap-3 rounded-xl border border-[#f0ece4] p-4"><div><div className="text-sm font-medium">{title}</div><div className="mt-1 text-xs text-[#8b918b]">{desc}</div></div><span className="text-xs font-medium text-[#559a76]">Review</span></div>)}</div>}
                {activeTab === "Workflows" && <div className="mt-5 grid gap-3 sm:grid-cols-2">{[["Lead capture","Collect and organize incoming inquiries"],["Follow-up preparation","Prepare replies for your approval"],["Appointment requests","Gather details and flag conflicts"],["Daily business brief","Summarize what needs your attention"]].map(([title,desc]) => <div key={title} className="rounded-xl border border-[#f0ece4] p-4"><div className="flex items-center gap-2 text-sm font-medium"><Workflow className="h-4 w-4 text-[#559fc0]" />{title}</div><p className="mt-2 text-xs text-[#8b918b]">{desc}</p><div className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-[#559a76]">Example workflow</div></div>)}</div>}
                {activeTab === "Activity" && <div className="mt-5 space-y-4">{activities.map(([time,title,detail]) => <div key={title} className="border-b border-[#f0ece4] pb-4"><div className="flex justify-between gap-3"><div className="text-sm font-medium">{title}</div><div className="text-[10px] text-[#a0a198]">{time}</div></div><p className="mt-1 text-xs text-[#8b918b]">{detail}</p></div>)}</div>}
              </section>
            )}

            <section className="mt-5 rounded-2xl border border-[#e9e2d6] bg-white p-5">
              <div className="flex items-center justify-between gap-3"><div><div className="flex items-center gap-2 text-sm font-semibold"><Sparkles className="h-4 w-4 text-[#d9954d]" /> Ask NOVAI</div><p className="mt-1 text-xs text-[#92968f]">Give your assistant a task in plain language.</p></div><span className="text-[10px] text-[#a0a198]">Preview mode</span></div>
              <div className="mt-4 space-y-2">
                <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-[#f6f2e9] p-3 text-xs leading-relaxed text-[#58635f]">I can help organize requests, prepare follow-ups and keep your workflows moving. What would you like me to take care of?</div>
                {sentMessages.map((item, i) => <div key={i} className="ml-auto max-w-[90%] rounded-2xl rounded-tr-sm bg-[#e5f2f7] p-3 text-xs text-[#3e687a]">{item}</div>)}
                {sentMessages.length > 0 && <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-[#f6f2e9] p-3 text-xs leading-relaxed text-[#58635f]">This is a visual preview, so I haven’t connected to your business tools or run that task yet. Once NOVAI is connected, this is where the real work will happen.</div>}
              </div>
              <form onSubmit={sendMessage} className="mt-4 flex gap-2">
                <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ask NOVAI to take care of something..." className="min-w-0 flex-1 rounded-xl border border-[#eae5db] bg-[#fffdf9] px-4 py-3 text-xs text-[#26343a] outline-none placeholder:text-[#a4a59d] focus:border-[#75bddd]" />
                <button type="submit" className="inline-flex items-center justify-center rounded-xl bg-[#263b3d] px-4 text-sm font-medium text-white transition hover:bg-[#355052]">Send <ArrowRight className="ml-2 h-4 w-4" /></button>
              </form>
            </section>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#a0a198]"><span>NOVAI preview · sample information only</span><span>Actions require a connected assistant and approved integrations.</span></div>
          </main>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------
   GLOBAL STYLES + BACKGROUND (slower, readable dark mode)
--------------------------------------------- */
/* ---------------------------------------------
   GLOBAL STYLES + BACKGROUND (slower, readable dark mode)
--------------------------------------------- */
function GlobalStyles() {
  return (
    <style>{`
      :root {
        --x: 50vw;
        --y: 30vh;
      }

      .cursor-glow {
        pointer-events: none;
        position: fixed;
        inset: 0;
        z-index: 0;
        background: radial-gradient(600px 600px at var(--x) var(--y),
          rgba(56,189,248,0.14),
          rgba(99,102,241,0.10),
          transparent 60%);
        transition: opacity 220ms ease;
        opacity: 0.85;
        mix-blend-mode: soft-light;
      }
      @keyframes marquee {
        0% { transform: translateX(0%); }
        100% { transform: translateX(-50%); }
      }

      @keyframes floaty {
        0% { transform: translate3d(0,0,0); }
        50% { transform: translate3d(0,-10px,0); }
        100% { transform: translate3d(0,0,0); }
      }

      @keyframes hue {
        0% { filter: hue-rotate(0deg) saturate(120%); }
        50% { filter: hue-rotate(140deg) saturate(135%); }
        100% { filter: hue-rotate(280deg) saturate(120%); }
      }

      @keyframes pan {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }

      .lava {
        background-size: 240% 240%;
        animation: pan 26s ease-in-out infinite, hue 40s linear infinite;
      }

      .floaty { animation: floaty 10s ease-in-out infinite; }
      .floaty2 { animation: floaty 14s ease-in-out infinite; }
      .floaty3 { animation: floaty 16s ease-in-out infinite; }

      .hud-grid {
        background-image:
          linear-gradient(to right, rgba(56,189,248,0.10) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(56,189,248,0.10) 1px, transparent 1px);
        background-size: 44px 44px;
        mask-image: radial-gradient(closest-side, rgba(0,0,0,0.8), transparent 80%);
      }
    `}</style>
  );
}

function LavaAura() {
  // Cursor glow
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Slight parallax depth
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spx = useSpring(px, { stiffness: 80, damping: 20, mass: 0.8 });
  const spy = useSpring(py, { stiffness: 80, damping: 20, mass: 0.8 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      px.set((e.clientX - cx) * 0.015);
      py.set((e.clientY - cy) * 0.015);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [px, py]);

  // Animated nodes appearing briefly on load
  const nodes = useMemo(() => {
    const n = 18;
    return new Array(n).fill(0).map((_, i) => ({
      id: `n-${i}`,
      top: Math.random() * 90 + 5,
      left: Math.random() * 90 + 5,
      size: Math.random() * 6 + 3,
      delay: Math.random() * 0.9,
    }));
  }, []);
  const [showNodes, setShowNodes] = useState(true);
  useEffect(() => {
    const t = window.setTimeout(() => setShowNodes(false), 2800);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <div className="cursor-glow" />
      <motion.div style={{ x: spx, y: spy }} className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Lava blobs (slower, elegant) */}
        <div
          className="absolute -top-48 -left-48 h-[36rem] w-[36rem] rounded-full blur-3xl opacity-60 lava floaty"
          style={{
            background:
              "radial-gradient(closest-side, rgba(56,189,248,0.48), rgba(56,189,248,0) 70%), conic-gradient(from 0deg, rgba(56,189,248,0.40), rgba(99,102,241,0.34), rgba(167,139,250,0.30), rgba(56,189,248,0.40))",
          }}
        />
        <div
          className="absolute top-[8%] -right-52 h-[44rem] w-[44rem] rounded-full blur-3xl opacity-55 lava floaty2"
          style={{
            background:
              "radial-gradient(closest-side, rgba(167,139,250,0.38), rgba(167,139,250,0) 70%), conic-gradient(from 90deg, rgba(99,102,241,0.34), rgba(56,189,248,0.30), rgba(244,114,182,0.20), rgba(99,102,241,0.34))",
          }}
        />
        <div
          className="absolute -bottom-56 left-[18%] h-[40rem] w-[40rem] rounded-full blur-3xl opacity-50 lava floaty3"
          style={{
            background:
              "radial-gradient(closest-side, rgba(244,114,182,0.26), rgba(244,114,182,0) 70%), conic-gradient(from 210deg, rgba(56,189,248,0.30), rgba(244,114,182,0.22), rgba(167,139,250,0.28), rgba(56,189,248,0.30))",
          }}
        />

        {/* Nodes burst */}
        <AnimatePresence>
          {showNodes &&
            nodes.map((n) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: [0, 1, 0], scale: [0.6, 1.1, 0.9] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.9, delay: n.delay, ease: "easeInOut" }}
                className="absolute rounded-full"
                style={{
                  top: `${n.top}%`,
                  left: `${n.left}%`,
                  width: n.size,
                  height: n.size,
                  background: "rgba(56,189,248,0.75)",
                  boxShadow: "0 0 18px rgba(56,189,248,0.45)",
                }}
              />
            ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

/* ---------------------------------------------
   LOGO (flower-of-life rotating, north star fixed)
--------------------------------------------- */
function LogoMark({ small }: { small?: boolean }) {
  return (
    <motion.div
      className={[
        "relative rounded-full border border-white/35 dark:border-white/12",
        "bg-white/55 dark:bg-white/[0.06] backdrop-blur",
        "shadow-[0_18px_50px_rgba(0,0,0,0.10)] dark:shadow-[0_18px_55px_rgba(0,0,0,0.45)]",
        "transition",
        small ? "h-9 w-9" : "h-12 w-12",
      ].join(" ")}
      whileHover={{
        scale: 1.02,
        boxShadow: "0 0 0 1px rgba(56,189,248,0.30), 0 18px 55px rgba(56,189,248,0.18)",
      }}
    >
      <div className="absolute inset-0 rounded-full overflow-hidden">
        <LogoEmblem />
      </div>
    </motion.div>
  );
}

function LogoEmblem() {
  // Outer flower wheel rotates slowly; star stays fixed.
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(56,189,248,0.95)" />
          <stop offset="0.55" stopColor="rgba(99,102,241,0.85)" />
          <stop offset="1" stopColor="rgba(167,139,250,0.85)" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="1.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <motion.g
        filter="url(#glow)"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "50px 50px" }}
        opacity={0.95}
      >
        {/* Flower-of-life style circles */}
        {flowerCircles().map((c, i) => (
          <circle
            key={i}
            cx={c.cx}
            cy={c.cy}
            r={c.r}
            fill="none"
            stroke="url(#g1)"
            strokeWidth="1.25"
            opacity={0.75}
          />
        ))}
        {/* Outer ring */}
        <circle cx="50" cy="50" r="44" fill="none" stroke="url(#g1)" strokeWidth="1.35" opacity="0.55" />
      </motion.g>

      {/* Center North Star (fixed, does not rotate) */}
      <g filter="url(#glow)">
        <path
          d={northStarPath()}
          fill="none"
          stroke="url(#g1)"
          strokeWidth="1.6"
          strokeLinejoin="round"
          opacity={0.95}
        />
      </g>
    </svg>
  );
}

function flowerCircles() {
  // 7-circle flower-of-life base + 6 ring circles
  const r = 16;
  const center = { x: 50, y: 50 };
  const pts = [
    center,
    { x: 50, y: 50 - r },
    { x: 50 + r * Math.sin(Math.PI / 3), y: 50 - r * Math.cos(Math.PI / 3) },
    { x: 50 + r * Math.sin(Math.PI / 3), y: 50 + r * Math.cos(Math.PI / 3) },
    { x: 50, y: 50 + r },
    { x: 50 - r * Math.sin(Math.PI / 3), y: 50 + r * Math.cos(Math.PI / 3) },
    { x: 50 - r * Math.sin(Math.PI / 3), y: 50 - r * Math.cos(Math.PI / 3) },
  ];

  // expand ring a bit for denser look
  const ringR = 26;
  const ringPts = new Array(6).fill(0).map((_, i) => {
    const a = (i * Math.PI) / 3;
    return { x: center.x + ringR * Math.cos(a), y: center.y + ringR * Math.sin(a) };
  });

  const circles = [...pts, ...ringPts].map((p) => ({ cx: p.x, cy: p.y, r }));
  return circles;
}

function northStarPath() {
  // A crisp 8-point star with inner geometry
  // Designed to feel like your reference: sharp points, symmetric, elegant.
  const cx = 50;
  const cy = 50;
  const R = 20; // outer
  const r = 8; // inner

  const pts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < 16; i++) {
    const ang = (-Math.PI / 2) + (i * Math.PI) / 8;
    const rad = i % 2 === 0 ? R : r;
    pts.push({ x: cx + rad * Math.cos(ang), y: cy + rad * Math.sin(ang) });
  }

  // polyline closed
  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ") + " Z";

  // inner cross-lines (subtle)
  const inner = [
    `M ${cx} ${cy - 14} L ${cx} ${cy + 14}`,
    `M ${cx - 14} ${cy} L ${cx + 14} ${cy}`,
    `M ${cx - 10} ${cy - 10} L ${cx + 10} ${cy + 10}`,
    `M ${cx + 10} ${cy - 10} L ${cx - 10} ${cy + 10}`,
  ].join(" ");

  return `${d} ${inner}`;
}

/* ---------------------------------------------
   CTA BUTTONS
--------------------------------------------- */
function MagneticButton({
  children,
  onClick,
  type = "button",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 240, damping: 22, mass: 0.7 });
  const sy = useSpring(y, { stiffness: 240, damping: 22, mass: 0.7 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      x.set(dx * 0.14);
      y.set(dy * 0.14);
    };
    const onLeave = () => {
      x.set(0);
      y.set(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [x, y]);

  return (
    <motion.button
      ref={ref}
      type={type}
      style={{ x: sx, y: sy }}
      onClick={onClick}
      className={
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-medium shadow-lg hover:shadow-xl transition " +
        className
      }
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
    >
      {children}
    </motion.button>
  );
}

function GhostPill({
  children,
  onClick,
  icon,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  icon?: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-full border border-white/35 dark:border-white/12 bg-white/70 dark:bg-white/[0.08] backdrop-blur px-4 py-2 text-sm shadow-sm hover:shadow transition"
    >
      {icon}
      {children}
    </button>
  );
}

/* ---------------------------------------------
   CARDS (more translucent in dark mode + readable)
--------------------------------------------- */
function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={[
        "rounded-3xl border border-white/30 dark:border-white/10",
        "bg-white/60 dark:bg-white/[0.06] backdrop-blur-xl",
        "shadow-[0_18px_55px_rgba(0,0,0,0.10)] dark:shadow-[0_18px_55px_rgba(0,0,0,0.45)]",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

/* ---------------------------------------------
   SMALL UI
--------------------------------------------- */
function MarqueeLine() {
  const text =
    "AI ASSISTANTS · AUTOMATED WORKFLOWS · LESS BUSYWORK · MORE TIME TO LIVE · ";
  return (
    <div className="relative z-10 border-y border-white/25 dark:border-white/10 bg-white/45 dark:bg-white/[0.05] backdrop-blur overflow-hidden">
      <div className="whitespace-nowrap flex">
        <div className="py-3 text-xs tracking-[0.35em] opacity-80 animate-[marquee_26s_linear_infinite]">
          {text.repeat(3)}
        </div>
        <div className="py-3 text-xs tracking-[0.35em] opacity-80 animate-[marquee_26s_linear_infinite]">
          {text.repeat(3)}
        </div>
      </div>
    </div>
  );
}
function Metric({ label, value, accent }: { label: string; value: string; accent?: "blue" }) {
  const glow =
    accent === "blue"
      ? "shadow-[0_0_0_1px_rgba(56,189,248,0.20),0_18px_55px_rgba(56,189,248,0.12)]"
      : "";
  return (
    <div className={`rounded-2xl border border-white/25 dark:border-white/10 bg-white/70 dark:bg-white/[0.08] backdrop-blur p-4 ${glow}`}>
      <div className="text-xs uppercase tracking-wider opacity-70">{label}</div>
      <div className="mt-2 text-3xl font-semibold">{value}</div>
    </div>
  );
}

/* ---------------------------------------------
   VISUALS
--------------------------------------------- */
function Waveform({
  slow,
  blue,
  text,
}: {
  slow?: boolean;
  blue?: boolean;
  text?: string;
}) {
  const say =
    text ??
    "Routine tasks organized, follow-ups prepared and workflows moving. Items needing your attention are clearly flagged.";

  // fewer, chunkier bars feels more like the ChatGPT call capsule
  const bars = useMemo(() => new Array(16).fill(0).map((_, i) => i), []);
  const duration = slow ? 6.4 : 5.0;

  const gradient = blue
    ? "linear-gradient(90deg, rgba(56,189,248,0.85), rgba(99,102,241,0.78), rgba(167,139,250,0.70))"
    : "linear-gradient(90deg, rgba(255,106,61,0.80), rgba(255,184,77,0.72), rgba(244,114,182,0.62))";

  // Build a “speech envelope” from the sentence:
  const frames = useMemo(() => {
    const tokens = say
      .replace(/\s+/g, " ")
      .trim()
      .split(/(\,|\.)|\s+/)
      .filter((t) => t && t.trim().length);

    const segments: Array<{ energy: number; len: number }> = [];
    const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));

    const wordEnergy = (w: string) => {
      let h = 0;
      for (let i = 0; i < w.length; i++) h = (h * 31 + w.charCodeAt(i)) >>> 0;
      const base = 0.55 + ((h % 100) / 100) * 0.45; // 0.55..1.0
      const emph =
        /(\d)/.test(w) || /(organized|prepared|workflow|attention)/i.test(w) ? 1.15 : 1.0;
      return clamp(base * emph, 0.35, 1.25);
    };

    tokens.forEach((t) => {
      const tok = t.trim();
      if (tok === ",") return segments.push({ energy: 0.08, len: 6 }); // pause
      if (tok === ".") return segments.push({ energy: 0.05, len: 12 }); // longer pause
      segments.push({ energy: wordEnergy(tok), len: 10 }); // word burst
    });

    const env: number[] = [];
    segments.forEach((s) => {
      for (let i = 0; i < s.len; i++) {
        const tt = s.len <= 1 ? 1 : i / (s.len - 1);
        const shape = Math.sin(Math.PI * tt); // 0→1→0
        env.push(s.energy * (0.25 + 0.75 * shape));
      }
    });

    const max = Math.max(...env, 1);
    return env.map((v) => v / max); // 0..1
  }, [say]);

  const heightsForBar = (barIndex: number) => {
    const baseMin = 4;
    const baseMax = 20;

    const keyframes: number[] = [];
    for (let i = 0; i < frames.length; i++) {
      const idx = (i + barIndex * 2) % frames.length;
      const a = frames[idx];

      // subtle deterministic wobble (keeps it alive but still “speech-like”)
      const wobble = 0.92 + (((barIndex * 19 + i * 11) % 10) / 50); // ~0.92..1.12
      keyframes.push(baseMin + (baseMax - baseMin) * a * wobble);
    }
    return keyframes;
  };

  return (
    <div className="relative">
      {/* Capsule */}
      <div className="relative h-10 rounded-full overflow-hidden border border-white/25 dark:border-white/10 bg-white/55 dark:bg-white/[0.06] backdrop-blur">
        {/* Soft animated glow blob (ChatGPT-ish vibe) */}
        <motion.div
          className="absolute inset-0 opacity-70"
          style={{
            background: gradient,
            filter: "blur(14px)",
          }}
          animate={{ x: ["-25%", "25%", "-25%"] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Inner dim layer so text around stays readable */}
        <div className="absolute inset-0 bg-white/30 dark:bg-black/25" />

        {/* Bars */}
        <div className="relative h-full px-3 flex items-center gap-1.5">
          {bars.map((i) => (
            <motion.div
              key={i}
              className="w-[3px] rounded-full"
              style={{
                background: "rgba(255,255,255,0.75)",
                opacity: 0.9,
              }}
              animate={{ height: heightsForBar(i) }}
              transition={{
                duration,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}

          {/* Center “dot” pulse */}
          <motion.div
            className="ml-1 h-2.5 w-2.5 rounded-full"
            style={{
              background: "rgba(255,255,255,0.8)",
              boxShadow: "0 0 18px rgba(255,255,255,0.25)",
            }}
            animate={{ scale: [1, 1.22, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------
   COPY BLOCKS
--------------------------------------------- */
function MiniOutcome({ icon, title, copy }: { icon: React.ReactNode; title: string; copy: string }) {
  return (
    <div className="rounded-2xl border border-white/25 dark:border-white/10 bg-white/70 dark:bg-white/[0.08] backdrop-blur p-4">
      <div className="flex items-center gap-2 text-sm font-semibold">
        {icon}
        {title}
      </div>
      <div className="mt-1 text-sm text-slate-800/85 dark:text-slate-100/80">{copy}</div>
    </div>
  );
}

function OfferCard({ icon, title, copy }: { icon: React.ReactNode; title: string; copy: string }) {
  return (
    <div className="rounded-2xl border border-white/25 dark:border-white/10 bg-white/60 dark:bg-white/[0.06] backdrop-blur p-4">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 opacity-90">{icon}</div>
        <div>
          <div className="text-sm font-semibold">{title}</div>
          <div className="mt-1 text-sm text-slate-800/85 dark:text-slate-100/80">{copy}</div>
        </div>
      </div>
    </div>
  );
}

function StepLine({ n, title, copy }: { n: string; title: string; copy: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/25 dark:border-white/10 bg-white/70 dark:bg-white/[0.08] text-xs font-semibold">
        {n}
      </div>
      <div>
        <div className="font-semibold">{title}</div>
        <div className="text-sm text-slate-800/85 dark:text-slate-100/80">{copy}</div>
      </div>
    </div>
  );
}

function SceneRow({ icon, title, copy }: { icon: React.ReactNode; title: string; copy: string }) {
  return (
    <div className="rounded-2xl border border-white/25 dark:border-white/10 bg-white/60 dark:bg-white/[0.06] backdrop-blur p-4">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 opacity-90">{icon}</div>
        <div>
          <div className="font-semibold">{title}</div>
          <div className="text-sm text-slate-800/85 dark:text-slate-100/80 mt-1">{copy}</div>
        </div>
      </div>
    </div>
  );
}

