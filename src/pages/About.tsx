import { motion } from "framer-motion";
import { ArrowRight, User, Dumbbell, HeartPulse } from "lucide-react";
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
          I Built This Because the Standard Approach{" "}
          <span className="gold-gradient-text">Wasn't Working</span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-[var(--color-text-secondary)] leading-relaxed max-w-2xl mx-auto"
          variants={fadeUp}
        >
          The story of how a fitness community became a health optimization ecosystem.
        </motion.p>
      </motion.div>
    </section>
  );
}

function Story() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          className="space-y-6 text-[var(--color-text-secondary)] leading-relaxed text-lg"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.p variants={fadeUp}>
            I started this whole thing in fitness. Built Iron Forge Brotherhood as a community for guys who wanted to train hard, eat right, and hold each other accountable. It grew to over 30,000 members across YouTube, Instagram, and Skool. Guys showing up every day, posting progress, asking questions, putting in the work.
          </motion.p>

          <motion.p variants={fadeUp}>
            And for a while that was enough. But the longer I worked with people — actually coaching them, answering their questions, watching their progress — the more I noticed a pattern. Guys doing everything right on paper and still not getting the results they should be getting. Training is dialed. Nutrition is dialed. Recovery is dialed. And nothing is moving.
          </motion.p>

          <motion.p variants={fadeUp}>
            So I started learning. Not more training science — I already knew that. I started learning about hormones, bloodwork markers, peptides, supplementation at clinical doses, sleep architecture, metabolic function. I partnered with physicians and clinical professionals who could actually prescribe and monitor treatments. And I started running labs on my coaching clients instead of just guessing.
          </motion.p>

          <motion.p variants={fadeUp}>
            That changed everything. Because once you have data — actual bloodwork — you stop guessing. You build protocols around what someone's body is actually doing, not what a template assumes it should be doing. And the results followed. Guys who had been plateaued for years started making progress again because we found the bottleneck and addressed it directly.
          </motion.p>

          <motion.p variants={fadeUp}>
            That's when I realized this wasn't just a fitness business anymore. It was a health optimization ecosystem. The community feeds education. The education builds understanding. The coaching applies it individually. The labs verify it's working. The supplements support it at doses that the research actually validates. And the AI system I built — FRIDAY — connects all of it so nothing falls through the cracks. That's where we are now, and that's what this whole thing exists to do.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="section-gradient-alt py-20 sm:py-28">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-10 text-center"
            style={{ fontFamily: "var(--font-display)" }}
            variants={fadeUp}
          >
            The <span className="gold-gradient-text">Philosophy</span>
          </motion.h2>

          <motion.div
            className="space-y-6 text-[var(--color-text-secondary)] leading-relaxed text-lg"
            variants={stagger}
          >
            <motion.p variants={fadeUp}>
              Everything I do starts with education. I give away the information for free because that's how trust works — you teach someone something real, something that actually helps them, and they remember that when they're ready for the next step. I don't gatekeep protocols behind a paywall and I don't hide pricing behind a phone call.
            </motion.p>

            <motion.p variants={fadeUp}>
              The pricing is transparent because I think you should know what something costs before you spend time evaluating it. The coaching is $5,000 for six months. That's on the website, it's in the first email you get from us, and it's on the application page. If that's not in your budget right now, the community and all the courses are free and they're not going anywhere.
            </motion.p>

            <motion.p variants={fadeUp}>
              Everything is data-driven. We don't guess. We draw labs, we analyze them, we build protocols from the results, and we verify that the protocols are working with follow-up labs. No claims without research backing — that's the rule I hold myself and my team to. If I can't point to published research supporting a recommendation, I don't make the recommendation.
            </motion.p>
          </motion.div>

          <motion.div
            className="mt-12 p-8 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-default)] text-center"
            variants={fadeUp}
          >
            <p className="text-lg text-[var(--color-text-secondary)] mb-6">
              That's the whole philosophy. If it resonates, the community is free and you're welcome in it.
            </p>
            <Button size="lg" asChild>
              <a href="https://www.skool.com/iron-forge-brotherhood" target="_blank" rel="noopener noreferrer">
                Join the Community
                <ArrowRight className="ml-1 h-5 w-5" />
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

const teamMembers = [
  {
    name: "Josh Holyfield",
    role: "Clinical protocols, content, ecosystem design",
    bio: "I run the monthly clinical protocol calls, review every set of labs, and make the decision on whether someone needs a doctor referral. I also produce all the education content across YouTube, Instagram, and TikTok.",
    icon: User,
    initials: "JH",
  },
  {
    name: "Quinten",
    role: "Men's fitness coaching (Iron Forge)",
    bio: "Quinten runs the weekly coaching calls for our men's clients. Training programming, nutrition plans, and week-by-week accountability. He's in the Skool community answering questions daily.",
    icon: Dumbbell,
    initials: "Q",
  },
  {
    name: "James",
    role: "Women's fitness coaching (Powerhouse)",
    bio: "James runs the weekly coaching calls for our women's clients. Same level of programming and accountability, built specifically around women's training and nutrition needs.",
    icon: Dumbbell,
    initials: "J",
  },
  {
    name: "Clinical Review Team",
    role: "Lab analysis and physician oversight",
    bio: "Our clinical review team includes registered nurses and physician assistants who assist with lab interpretation. When prescriptions are needed, we coordinate with board-certified physicians through our medical partner.",
    icon: HeartPulse,
    initials: "CR",
  },
];

function Team() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-6">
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
            The <span className="gold-gradient-text">Team</span>
          </motion.h2>

          <div className="grid sm:grid-cols-2 gap-6">
            {teamMembers.map((member) => (
              <motion.div
                key={member.name}
                className="bg-[var(--color-bg-card)] border border-[var(--color-border-default)] rounded-xl p-8 transition-all duration-300 hover:border-[var(--color-border-accent)] card-glow"
                variants={fadeUp}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-brand-gold-muted)] flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-[var(--color-brand-gold)]">{member.initials}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
                      {member.name}
                    </h3>
                    <p className="text-sm text-[var(--color-brand-gold)]">{member.role}</p>
                  </div>
                </div>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <>
      <Hero />
      <Story />
      <Philosophy />
      <Team />
    </>
  );
}
