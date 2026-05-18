import { motion } from "framer-motion";
import { ArrowRight, ClipboardCheck, FlaskConical, Stethoscope, Dumbbell, Shield, HeartPulse, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

function Hero() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg-base)] via-[var(--color-bg-surface)] to-[var(--color-bg-base)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,168,78,0.06)_0%,transparent_60%)]" />

      <motion.div
        className="relative max-w-4xl mx-auto px-6 text-center"
        initial="hidden"
        animate="visible"
        variants={stagger}
      >
        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 text-balance"
          style={{ fontFamily: "var(--font-display)" }}
          variants={fadeUp}
        >
          Health Optimization Coaching —{" "}
          <span className="gold-gradient-text">Built Around Your Bloodwork, Not a Template</span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-[var(--color-text-secondary)] leading-relaxed max-w-2xl mx-auto"
          variants={fadeUp}
        >
          Labs. Protocols. A dedicated coach. Monthly clinical calls with me. One system designed to optimize your biology based on data, not guesswork.
        </motion.p>
      </motion.div>
    </section>
  );
}

function WhatsIncluded() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.p
            className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-12"
            variants={fadeUp}
          >
            This is the complete system. You get a team — not a template. A fitness coach handles your training and nutrition weekly. I handle your clinical protocols monthly. Your labs get drawn quarterly and analyzed by our AI system before I review them personally. And if your bloodwork shows you need medical intervention — hormone replacement, peptides, whatever — we coordinate the doctor referral directly. You don't have to figure out any of that on your own.
          </motion.p>

          <motion.div
            className="bg-[var(--color-bg-card)] border border-[var(--color-border-accent)] rounded-2xl p-8 sm:p-10 mb-12"
            variants={fadeUp}
          >
            <div className="text-center mb-8">
              <p className="text-4xl sm:text-5xl font-extrabold gold-gradient-text mb-2" style={{ fontFamily: "var(--font-display)" }}>
                $5,000
              </p>
              <p className="text-lg text-[var(--color-text-secondary)]">6-month commitment</p>
            </div>

            <div className="space-y-4 mb-8">
              {[
                "Dedicated fitness coach (weekly calls)",
                "Clinical protocol manager (monthly calls with Josh)",
                "AI-powered lab analysis and clinical reporting",
                "Quarterly bloodwork review and protocol optimization",
                "Doctor referral and prescription coordination when needed",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <ChevronRight className="h-5 w-5 text-[var(--color-brand-gold)] mt-0.5 shrink-0" />
                  <p className="text-[var(--color-text-primary)]">{item}</p>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-[var(--color-border-default)] space-y-2 text-sm text-[var(--color-text-muted)]">
              <p>After 6 months: $750/mo to continue</p>
              <p>Supplements, peptides, and prescriptions purchased separately as needed. Your team recommends. You decide.</p>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                icon: Dumbbell,
                title: "Weekly Fitness Coaching",
                body: "Your coach builds your training program and nutrition plan, then holds you accountable to executing it. Weekly calls, program adjustments based on your progress and your labs, and direct access through the community for questions between calls.",
              },
              {
                icon: Stethoscope,
                title: "Monthly Clinical Calls",
                body: "Once a month you get on a call with me. We review your protocols, adjust based on how you're responding, and plan the next phase. This is where the clinical side and the fitness side connect — because your training should be informed by your bloodwork, not independent of it.",
              },
              {
                icon: FlaskConical,
                title: "Quarterly Labs",
                body: "Every three months we draw labs. The AI system extracts and analyzes your results, then I review them personally. We're tracking trends over time — not just snapshots — so we can see what's working and what needs to change.",
              },
              {
                icon: Shield,
                title: "Doctor Referral",
                body: "If your labs show that you need medical intervention — testosterone replacement, peptide protocols, thyroid treatment, whatever — we coordinate that directly with our physician partner. You don't have to find a doctor, explain your situation from scratch, or figure out what to ask for. We handle the handoff.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                className="bg-[var(--color-bg-card)] border border-[var(--color-border-default)] rounded-xl p-6 transition-all duration-300 hover:border-[var(--color-border-accent)]"
                variants={fadeUp}
              >
                <div className="w-10 h-10 rounded-lg bg-[var(--color-brand-gold-muted)] flex items-center justify-center mb-4">
                  <item.icon className="h-5 w-5 text-[var(--color-brand-gold)]" />
                </div>
                <h3
                  className="text-lg font-bold text-[var(--color-text-primary)] mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const steps = [
  {
    number: "01",
    title: "Apply",
    body: "You fill out an application with your health history, goals, and a commitment confirmation. There's no discovery call — the application is your intake. Payment link is sent immediately after.",
    icon: ClipboardCheck,
  },
  {
    number: "02",
    title: "Labs",
    body: "Once you're enrolled, we get your first set of labs drawn. We tell you exactly what to order and how to prepare. Results come back within 5-7 business days.",
    icon: FlaskConical,
  },
  {
    number: "03",
    title: "Clinical Review",
    body: "Your labs get processed by our AI system and then reviewed by me personally. I build your initial protocol based on what the data shows — not based on a template or what worked for someone else.",
    icon: Stethoscope,
  },
  {
    number: "04",
    title: "Coaching Active",
    body: "Your coach reaches out, you schedule your first call, and the weekly rhythm starts. Training, nutrition, accountability, and clinical oversight — all running in parallel.",
    icon: Dumbbell,
  },
];

function HowItWorks() {
  return (
    <section className="section-gradient-alt py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-12 text-center"
            style={{ fontFamily: "var(--font-display)" }}
            variants={fadeUp}
          >
            How It <span className="gold-gradient-text">Works</span>
          </motion.h2>

          <div className="space-y-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                className="flex gap-6 items-start"
                variants={fadeUp}
              >
                <div className="shrink-0 w-14 h-14 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-default)] flex items-center justify-center">
                  <span className="text-lg font-bold gold-gradient-text">{step.number}</span>
                </div>

                <div className="flex-1 pb-6" style={{ borderBottom: i < steps.length - 1 ? "1px solid var(--color-border-subtle)" : "none" }}>
                  <h3
                    className="text-xl font-bold text-[var(--color-text-primary)] mb-2"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-[var(--color-text-secondary)] leading-relaxed">{step.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TransparentPricing() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="text-center"
        >
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-10"
            style={{ fontFamily: "var(--font-display)" }}
            variants={fadeUp}
          >
            Transparent <span className="gold-gradient-text">Pricing</span>
          </motion.h2>

          <motion.div
            className="text-lg text-[var(--color-text-secondary)] leading-relaxed space-y-6 text-left"
            variants={fadeUp}
          >
            <p>
              I'm putting the price right here because I don't believe in hiding it behind a phone call. You should know what something costs before you decide if it's worth your time to learn more about it.
            </p>
            <p>
              The coaching is $5,000 for a six-month commitment. After six months, it's $750 per month to continue with your team, your quarterly labs, and your monthly clinical calls.
            </p>
            <p>
              Products — supplements, peptides, prescriptions — are purchased separately as needed. Your team makes recommendations based on your labs and protocols. You decide what to buy and when. Nothing is bundled into the coaching fee and nothing is required.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function GenderSelection() {
  return (
    <section className="section-gradient-alt py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.p
            className="text-lg text-[var(--color-text-secondary)] leading-relaxed text-center mb-12 max-w-2xl mx-auto"
            variants={fadeUp}
          >
            The coaching experience is the same regardless of which community you join. The difference is your coach and your community. Men join Iron Forge Brotherhood. Women join Powerhouse Fitness. Choose your path below.
          </motion.p>

          <div className="grid sm:grid-cols-2 gap-6">
            <motion.div
              className="bg-[var(--color-bg-card)] border border-[var(--color-border-default)] rounded-xl p-8 text-center transition-all duration-300 hover:border-[var(--color-border-accent)] card-glow"
              variants={fadeUp}
            >
              <div className="w-16 h-16 rounded-full bg-[var(--color-brand-gold-muted)] mx-auto mb-6 flex items-center justify-center">
                <Shield className="h-8 w-8 text-[var(--color-brand-gold)]" />
              </div>

              <h3
                className="text-2xl font-bold text-[var(--color-text-primary)] mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Men
              </h3>
              <p className="text-sm text-[var(--color-brand-gold)] font-semibold mb-4">Iron Forge Brotherhood</p>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-8">
                Men's health optimization coaching. Quinten is your fitness coach. Iron Forge Brotherhood is your community. Weekly calls, monthly clinical protocols with Josh, quarterly labs.
              </p>

              <Button size="lg" className="w-full" asChild>
                <a href="https://theironforge.us/apply" target="_blank" rel="noopener noreferrer">
                  Apply — Iron Forge
                  <ArrowRight className="ml-1 h-5 w-5" />
                </a>
              </Button>
            </motion.div>

            <motion.div
              className="bg-[var(--color-bg-card)] border border-[var(--color-border-default)] rounded-xl p-8 text-center transition-all duration-300 hover:border-[var(--color-border-accent)] card-glow"
              variants={fadeUp}
            >
              <div className="w-16 h-16 rounded-full bg-[var(--color-brand-gold-muted)] mx-auto mb-6 flex items-center justify-center">
                <HeartPulse className="h-8 w-8 text-[var(--color-brand-gold)]" />
              </div>

              <h3
                className="text-2xl font-bold text-[var(--color-text-primary)] mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Women
              </h3>
              <p className="text-sm text-[var(--color-brand-gold)] font-semibold mb-4">Powerhouse Fitness</p>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-8">
                Women's health optimization coaching. James is your fitness coach. Powerhouse Fitness is your community. Weekly calls, monthly clinical protocols with Josh, quarterly labs.
              </p>

              <Button size="lg" className="w-full" asChild>
                <a href="https://powerhousefitness.us/apply" target="_blank" rel="noopener noreferrer">
                  Apply — Powerhouse
                  <ArrowRight className="ml-1 h-5 w-5" />
                </a>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const faqItems = [
  {
    question: "Is there a discovery call?",
    answer:
      "No. Your application is your intake. You fill out your health history, goals, and commitment confirmation. The payment link is sent immediately. The first real conversation you have with us is your first coaching call — not a sales pitch.",
  },
  {
    question: "What if I just want fitness coaching without the clinical side?",
    answer:
      "This program is health optimization — that means labs, protocols, and clinical oversight are built into the structure. Your fitness coach is part of a clinical team, not a standalone trainer. If you want standalone training programs without the clinical component, those are available as self-guided programs through Iron Forge for $50 each.",
  },
  {
    question: "What about prescriptions — HRT, TRT, peptides?",
    answer:
      "If your labs show you need medical intervention, we coordinate a doctor referral through our physician partner. That's a separate clinical relationship with separate billing. We make the introduction and share your relevant data so you don't have to start from scratch. Prescriptions are never required as part of coaching.",
  },
  {
    question: "Can I cancel?",
    answer:
      "The commitment is six months. There is no refund policy and no early cancellation. This is a system that takes time to produce results — labs, protocol adjustments, and measurable progress happen over months, not weeks. The six-month structure exists because that's how long it actually takes to optimize meaningfully.",
  },
  {
    question: "What happens after six months?",
    answer:
      "You can continue at $750 per month. That keeps your coach, your quarterly labs, your monthly clinical calls, and your full team. Most clients continue because the optimization process is ongoing — new labs reveal new opportunities every quarter.",
  },
];

function FAQ() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-12 text-center"
            style={{ fontFamily: "var(--font-display)" }}
            variants={fadeUp}
          >
            Frequently Asked <span className="gold-gradient-text">Questions</span>
          </motion.h2>

          <motion.div variants={fadeUp}>
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Optimize() {
  return (
    <>
      <Hero />
      <WhatsIncluded />
      <HowItWorks />
      <TransparentPricing />
      <GenderSelection />
      <FAQ />
    </>
  );
}
