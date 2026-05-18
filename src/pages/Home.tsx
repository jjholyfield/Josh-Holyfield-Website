import { motion } from "framer-motion";
import { ArrowRight, Play, Users, FlaskConical, Dumbbell } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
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
          Your Health Has a Blueprint.{" "}
          <span className="gold-gradient-text">You Just Haven't Read It Yet.</span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-[var(--color-text-secondary)] leading-relaxed max-w-2xl mx-auto mb-10"
          variants={fadeUp}
        >
          I built a system that connects labs, clinical protocols, fitness coaching, and a 30,000-member community into one health optimization ecosystem. Everything starts with the free community.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          variants={fadeUp}
        >
          <Button size="xl" asChild>
            <a href="https://www.skool.com/iron-forge-brotherhood" target="_blank" rel="noopener noreferrer">
              Join the Free Community
              <ArrowRight className="ml-1 h-5 w-5" />
            </a>
          </Button>
          <Button variant="secondary" size="xl" asChild>
            <Link href="/optimize">Learn About Coaching</Link>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}

const ecosystemCards = [
  {
    icon: Users,
    title: "Iron Forge Brotherhood / Powerhouse Fitness",
    body: "30,000+ members. Free courses on training, nutrition, hormone optimization, and supplementation. Community Q&A where you can post labs and get feedback. I built this because the information shouldn't be gated behind a paywall — the community is free and it stays free.",
    cta: "Join Free",
    href: "https://www.skool.com/iron-forge-brotherhood",
  },
  {
    icon: FlaskConical,
    title: "Health Optimization Coaching",
    body: "$5,000 for six months. You get a dedicated fitness coach for weekly calls, monthly clinical protocol calls with me, quarterly labs with full clinical review, and AI-powered lab analysis. This is for people who want a team building their protocol, not a template they follow alone.",
    cta: "Learn More",
    href: "/optimize",
    internal: true,
  },
  {
    icon: Dumbbell,
    title: "Anvil Nutrition",
    body: "Supplements dosed at the concentrations that actually produce results in clinical research. Full label transparency. No proprietary blends. No pixie-dusted formulas. Just the ingredients, at the doses, that the literature supports.",
    cta: "Shop Supplements",
    href: "https://anvilnutrition.us",
  },
];

function Ecosystem() {
  return (
    <section className="section-gradient-alt py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.p
            className="text-lg sm:text-xl text-[var(--color-text-secondary)] leading-relaxed max-w-3xl mx-auto text-center mb-16"
            variants={fadeUp}
          >
            Everything I've built connects into one system. The free community gives you courses, education, and a place to ask questions. The coaching program gives you a dedicated team — labs, protocols, a fitness coach, and monthly clinical calls with me. And Anvil gives you supplements that are actually dosed at the concentrations that the research says work. You can use any part of this independently, or you can use all of it together. There's no pressure to move up because there's no "up" — there's just what you need right now.
          </motion.p>

          <div className="grid md:grid-cols-3 gap-6">
            {ecosystemCards.map((card) => (
              <motion.div
                key={card.title}
                className="group relative bg-[var(--color-bg-card)] border border-[var(--color-border-default)] rounded-xl p-8 flex flex-col transition-all duration-300 hover:border-[var(--color-border-accent)] card-glow"
                variants={fadeUp}
              >
                <div className="w-12 h-12 rounded-lg bg-[var(--color-brand-gold-muted)] flex items-center justify-center mb-6">
                  <card.icon className="h-6 w-6 text-[var(--color-brand-gold)]" />
                </div>

                <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-4" style={{ fontFamily: "var(--font-display)" }}>
                  {card.title}
                </h3>

                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed flex-1 mb-6">
                  {card.body}
                </p>

                {card.internal ? (
                  <Button variant="outline" className="w-full" asChild>
                    <Link href={card.href}>
                      {card.cta}
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                ) : (
                  <Button variant="outline" className="w-full" asChild>
                    <a href={card.href} target="_blank" rel="noopener noreferrer">
                      {card.cta}
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </a>
                  </Button>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function WhoIsJosh() {
  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="grid lg:grid-cols-5 gap-12 items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.div
            className="lg:col-span-2 relative"
            variants={fadeUp}
          >
            <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-[var(--color-bg-elevated)] to-[var(--color-bg-muted)] border border-[var(--color-border-default)] overflow-hidden flex items-center justify-center">
              <div className="text-center px-8">
                <div className="w-24 h-24 rounded-full bg-[var(--color-brand-gold-muted)] mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl font-bold gold-gradient-text">JH</span>
                </div>
                <p className="text-sm text-[var(--color-text-muted)]">Professional photo placeholder</p>
              </div>
            </div>
          </motion.div>

          <motion.div className="lg:col-span-3 space-y-6" variants={fadeUp}>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Who Is <span className="gold-gradient-text">Josh</span>
            </h2>

            <div className="space-y-5 text-[var(--color-text-secondary)] leading-relaxed">
              <p>
                I started in fitness. Built a community of over 30,000 guys who wanted to get stronger, leaner, and more disciplined. YouTube, Instagram, all of it — training content, accountability, the whole thing. And it worked for what it was.
              </p>
              <p>
                But the longer I coached, the more I realized that training harder wasn't the bottleneck for most of the guys I was working with. The bottleneck was biological. Guys in their 30s and 40s training six days a week with nutrition dialed in and still not getting results because their hormones were tanked, their sleep architecture was broken, or they were running on a supplement stack that wasn't doing anything at the doses they were taking.
              </p>
              <p>
                So I partnered with clinical professionals — physicians, RNs, PAs — and built a system where bloodwork drives everything. You get labs drawn. We analyze them. We build a protocol around what your body actually needs, not what a generic template says. And then a coach holds you accountable to executing that protocol week by week. That's what health optimization actually looks like when you do it right — it's data-driven, it's coached, and it's built around your biology, not someone else's program.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

const videoPlaceholders = [
  { id: 1, title: "Video 1" },
  { id: 2, title: "Video 2" },
  { id: 3, title: "Video 3" },
];

function YouTubePreview() {
  return (
    <section className="section-gradient-alt py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="text-center"
        >
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-6"
            style={{ fontFamily: "var(--font-display)" }}
            variants={fadeUp}
          >
            Free Education, <span className="gold-gradient-text">Every Week</span>
          </motion.h2>

          <motion.p
            className="text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-2xl mx-auto mb-12"
            variants={fadeUp}
          >
            I publish free education on health optimization every week. Training, nutrition, hormones, peptides, supplementation protocols — all backed by research, all explained so you can actually understand the mechanism and make informed decisions.
          </motion.p>

          <motion.div className="grid md:grid-cols-3 gap-6 mb-10" variants={fadeUp}>
            {videoPlaceholders.map((video) => (
              <div
                key={video.id}
                className="aspect-video rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-default)] flex items-center justify-center group cursor-pointer transition-all duration-300 hover:border-[var(--color-border-accent)] card-glow"
              >
                <div className="w-14 h-14 rounded-full bg-[var(--color-brand-gold-muted)] flex items-center justify-center group-hover:bg-[var(--color-brand-gold)] transition-colors duration-300">
                  <Play className="h-6 w-6 text-[var(--color-brand-gold)] group-hover:text-[var(--color-text-inverse)] transition-colors duration-300 ml-0.5" />
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp}>
            <Button variant="outline" size="lg" asChild>
              <a href="https://youtube.com/@joshholyfield" target="_blank" rel="noopener noreferrer">
                Subscribe on YouTube
                <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Merch() {
  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="text-center"
        >
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-4"
            style={{ fontFamily: "var(--font-display)" }}
            variants={fadeUp}
          >
            Gear for the <span className="gold-gradient-text">Brotherhood</span>
          </motion.h2>

          <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 mb-10" variants={fadeUp}>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="aspect-square rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-default)] flex items-center justify-center transition-all duration-300 hover:border-[var(--color-border-accent)] card-glow"
              >
                <div className="text-center px-6">
                  <Dumbbell className="h-10 w-10 text-[var(--color-text-muted)] mx-auto mb-3" />
                  <p className="text-sm text-[var(--color-text-muted)]">Product {i}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp}>
            <Button variant="outline" size="lg" asChild>
              <a href="https://joshholyfield.com/collections/all" target="_blank" rel="noopener noreferrer">
                Shop All
                <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Ecosystem />
      <WhoIsJosh />
      <YouTubePreview />
      <Merch />
    </>
  );
}
