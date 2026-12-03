import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Eye,
  Flame,
  FlaskConical,
  GraduationCap,
  Sparkles,
  Target,
} from "lucide-react";

const missionPoints = [
  "Decode the subtle layers of human behaviour, energy, and purpose.",
  "Apply time-tested Vedic tools in modern classrooms, counselling, and coaching.",
  "Guide students holistically beyond rote learning toward clarity, confidence, and goal attainment.",
];

const corePillars = [
  {
    sanskrit: "Gyan",
    english: "Wisdom",
    essence: "Authentic, scriptural-backed knowledge of Vedic sciences.",
    icon: BookOpen,
    step: "01",
  },
  {
    sanskrit: "Vigyan",
    english: "Applied Science",
    essence: "Evidence-based, practical tools like graphology, numerology, and logo science.",
    icon: FlaskConical,
    step: "02",
  },
  {
    sanskrit: "Siksha",
    english: "Education",
    essence: "Empowering teachers and professionals to become transformative mentors.",
    icon: GraduationCap,
    step: "03",
  },
  {
    sanskrit: "Sadhana",
    english: "Practice",
    essence: "Panchkosha-based holistic development of teacher and student alike.",
    icon: Flame,
    step: "04",
  },
  {
    sanskrit: "Prayojan",
    english: "Purpose",
    essence: "Aligning every learner’s path with their desired goals and dharma.",
    icon: Compass,
    step: "05",
  },
];

export function VedantaGurukulVision({ showExploreLink = true }: { showExploreLink?: boolean }) {
  return (
    <section
      id="vedanta-siksha-gurukul"
      className="section relative overflow-hidden bg-gradient-to-b from-ivory via-cream/40 to-ivory border-y border-gold/25"
    >
      {/* Subtle ambient golden accent */}
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-gold/10 blur-[110px]" />

      <div className="container-x relative z-10">
        {/* Header & Signature Taglines */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-gold-deep">
            <Sparkles className="h-3.5 w-3.5" />
            <span>VSGI • Vedanta Siksha Gurukul International</span>
          </span>

          <h2 className="mt-4 font-display text-plum">
            Where Ancient Wisdom Meets Modern Purpose
          </h2>

          <p className="mt-3 font-display text-lg sm:text-xl italic text-gold-deep">
            &ldquo;Gurukul of the Mind, Energy, and Destiny.&rdquo;
          </p>

          <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-gold/25 bg-white/80 px-4 py-1.5 text-xs sm:text-sm font-medium text-plum shadow-xs">
            <span>Transforming Teachers</span>
            <span className="text-gold">•</span>
            <span>Empowering Students</span>
            <span className="text-gold">•</span>
            <span>Reviving Vedic Sciences</span>
          </div>
        </div>

        {/* Vision & Mission Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 items-stretch">
          {/* Vision Card (Royal Blue Signature Card) */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-gold/35 bg-gradient-to-br from-plum-deep via-plum to-plum-darkest p-7 sm:p-9 text-ivory shadow-luxury">
            <div>
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-gold/40 bg-gold/15 text-gold-light">
                  <Eye className="h-6 w-6" strokeWidth={1.6} />
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-light/90">
                    Our Vision
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-ivory">
                    Reawakening the Gurukul Spirit
                  </h3>
                </div>
              </div>

              <p className="mt-6 text-sm sm:text-base leading-relaxed text-ivory/90">
                To reawaken the Gurukul spirit of India by integrating deep Vedic sciences into
                contemporary education and professional practice—creating a world where every
                teacher, mentor, and student is empowered with ancient wisdom to unlock their
                highest potential and realize their destined goals.
              </p>
            </div>

            <div className="mt-8 border-t border-gold/25 pt-5">
              <p className="text-xs uppercase tracking-widest text-gold-light/85 font-semibold">
                Guiding Ethos
              </p>
              <p className="mt-1.5 font-display text-base sm:text-lg italic text-gold-light">
                &ldquo;By bridging ancient insight with practical pedagogy, we cultivate educators who do not merely teach, but transform.&rdquo;
              </p>
            </div>
          </div>

          {/* Mission Card (Sacred Ivory & Gold Card) */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-gold/30 bg-white/95 p-7 sm:p-9 shadow-soft">
            <div>
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-gold/35 bg-cream text-gold-deep">
                  <Target className="h-6 w-6" strokeWidth={1.6} />
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-deep">
                    Our Mission
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-plum">
                    Preserving &amp; Teaching Profound Vedic Sciences
                  </h3>
                </div>
              </div>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-charcoal/85">
                <strong className="font-semibold text-plum">Vedanta Siksha Gurukul</strong> is
                dedicated to preserving, researching, and teaching the profound sciences of Indian
                heritage—
                <span className="font-medium text-plum">
                  Handwriting &amp; Signature Science, Numerology, Scientific Logo Analysis,
                  Wristwatch Therapy, Vastu Shastra, and Panchkosha Vigyan
                </span>
                —through authentic, experiential learning.
              </p>

              <div className="mt-6 rounded-2xl border border-gold/20 bg-cream/40 p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep mb-3.5">
                  We train teachers, professionals, and life-transformation practitioners to:
                </p>
                <ul className="space-y-3">
                  {missionPoints.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm sm:text-[0.95rem] text-charcoal/85">
                      <CheckCircle2 className="h-5 w-5 text-gold-deep shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 pt-4 border-t border-gold/20">
              {[
                "Handwriting & Signature Science",
                "Numerology",
                "Scientific Logo Analysis",
                "Wristwatch Therapy",
                "Vastu Shastra",
                "Panchkosha Vigyan",
              ].map((discipline) => (
                <span
                  key={discipline}
                  className="rounded-full border border-gold/30 bg-ivory px-3 py-1 text-xs font-medium text-plum"
                >
                  {discipline}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 5 Core Pillars */}
        <div className="mt-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs uppercase tracking-widest font-semibold text-gold-deep">
              Foundational Framework
            </span>
            <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-medium text-plum">
              Five Core Pillars of Vedanta Siksha Gurukul
            </h3>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5 items-stretch">
            {corePillars.map(({ sanskrit, english, essence, icon: Icon, step }) => (
              <article
                key={sanskrit}
                className="group relative flex flex-col justify-between rounded-3xl border border-gold/30 bg-white/95 p-6 shadow-soft transition-all duration-300 hover:border-gold hover:shadow-gold-glow hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="grid h-11 w-11 place-items-center rounded-2xl border border-gold/35 bg-cream/80 text-gold-deep transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                    <span className="font-display text-xl font-semibold text-gold/70">
                      {step}
                    </span>
                  </div>

                  <h4 className="font-display text-xl font-semibold text-plum group-hover:text-gold-deep transition-colors">
                    {sanskrit}
                  </h4>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep mt-0.5">
                    {english}
                  </p>

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-charcoal/80">
                    {essence}
                  </p>
                </div>

                <div className="mt-5 h-0.5 w-10 rounded-full bg-gold/40 transition-all duration-300 group-hover:w-full group-hover:bg-gold" />
              </article>
            ))}
          </div>

          {showExploreLink && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link href="/gurukul" className="btn-plum group">
                <span>Explore Vedanta Siksha Gurukul (VSGI)</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/courses" className="btn-gold">
                <span>View VSGI Courses &amp; Certifications</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
