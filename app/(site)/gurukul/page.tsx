import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  GraduationCap,
  Hash,
  HeartHandshake,
  Layers,
  MessageCircle,
  PenLine,
  School,
  ShieldCheck,
  Sparkles,
  Users,
  Watch,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Portrait } from "@/components/Portrait";
import { VedantaGurukulVision } from "@/components/VedantaGurukulVision";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { getSettings } from "@/lib/data";
import { buildMetadata, webPageSchema } from "@/lib/seo";
import { waLink } from "@/lib/env";

export async function generateMetadata() {
  return buildMetadata({
    path: "/gurukul",
    title: "VSGI — Vedanta Siksha Gurukul International | Dr. Anameka S Panda",
    description:
      "Vedanta Siksha Gurukul International (VSGI) by Dr. Anameka S Panda: Reviving India's ancient Vedic sciences—Handwriting & Signature Science, Numerology, Scientific Logo Analysis, Wristwatch Therapy, Vastu Shastra, and Panchkosha Vigyan.",
  });
}

const disciplinesTaught = [
  {
    title: "Handwriting & Signature Science",
    description:
      "Understanding personality, aptitude, and learning patterns through the written self.",
    icon: PenLine,
    href: "/courses",
    badge: "Graphology & Therapy",
  },
  {
    title: "Numerology",
    description:
      "Using numbers to reveal life direction, strengths, and timing.",
    icon: Hash,
    href: "/courses",
    badge: "Vibrational Science",
  },
  {
    title: "Scientific Logo Analysis",
    description:
      "Reading the energy and intent behind brands and symbols.",
    icon: Sparkles,
    href: "/courses",
    badge: "Brand Geometry",
  },
  {
    title: "Wristwatch Therapy",
    description:
      "Exploring behavioural patterns and emotional balance through a personal, everyday object.",
    icon: Watch,
    href: "/courses",
    badge: "Chrono-Therapy",
  },
  {
    title: "Vastu Shastra",
    description:
      "Harmonising living and working spaces with natural energy.",
    icon: Compass,
    href: "/courses",
    badge: "Spatial Harmony",
  },
  {
    title: "Panchkosha Vigyan",
    description:
      "Developing the five sheaths of body, breath, mind, intellect, and bliss for holistic well-being.",
    icon: Layers,
    href: "/courses",
    badge: "Holistic Wellness",
  },
];

const whoWeServe = [
  {
    title: "Teachers & Educators",
    description:
      "Teachers and educators seeking deeper insight into their students—going beyond rote learning to understand emotional, behavioural, and cognitive patterns in the classroom.",
    icon: School,
    tag: "Classroom Mastery",
  },
  {
    title: "Counsellors, Coaches & Wellness Professionals",
    description:
      "Counsellors, coaches, and wellness professionals adding authentic, time-tested Vedic diagnostic and transformational tools to their client practice.",
    icon: HeartHandshake,
    tag: "Practitioner Excellence",
  },
  {
    title: "Parents & Students",
    description:
      "Parents and students working toward academic clarity, emotional confidence, exam readiness, and lifelong personal goals.",
    icon: Users,
    tag: "Goal Attainment",
  },
];

export default async function GurukulPage() {
  const s = await getSettings();

  return (
    <>
      <JsonLd
        data={webPageSchema(
          "/gurukul",
          "Vedanta Siksha Gurukul International (VSGI)",
          "Vedanta Siksha Gurukul International (VSGI) is an academy dedicated to reviving India's ancient Vedic sciences and bringing them into modern education and professional practice."
        )}
      />

      <PageHero
        badge="VSGI • Vedanta Siksha Gurukul International"
        title="Vedanta Siksha Gurukul International"
        crumbs={[{ name: "Vedanta Siksha Gurukul (VSGI)", path: "/gurukul" }]}
        intro="Where Ancient Wisdom Meets Modern Purpose. An academy founded by Dr. Anameka S Panda, dedicated to reviving India's ancient Vedic sciences and bringing them into modern education, counselling, and professional practice."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/courses" className="btn-ghost-light !py-2.5 !px-5 text-xs sm:text-sm">
            <BookOpen className="h-4 w-4" />
            <span>Explore VSGI Courses</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-white/5 px-3.5 py-2 text-xs font-medium text-gold-light">
            <ShieldCheck className="h-3.5 w-3.5 text-gold" />
            <span>anamekavsgi.com • Online &amp; Offline Academy</span>
          </span>
        </div>
      </PageHero>

      {/* Institutional Accreditation Strip */}
      <div className="bg-plum-darkest text-ivory py-3 px-4 border-y border-gold/30 text-center">
        <p className="container-x text-xs sm:text-sm font-medium tracking-wide text-gold-light/95 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-semibold text-gold">
            <ShieldCheck className="h-4 w-4" />
            ISO 9001-2015 Certified
          </span>
          <span className="hidden sm:inline text-gold/40">•</span>
          <span>VSGI — Vedanta Siksha Gurukul International</span>
          <span className="hidden sm:inline text-gold/40">•</span>
          <span className="text-ivory/80">A Unit of IVARC • Indian Vastu &amp; Astrological Research Centre (Regd)</span>
        </p>
      </div>

      {/* About Vedanta Siksha Gurukul + Our Approach + Our Promise */}
      <section className="section bg-ivory">
        <div className="container-x grid gap-10 lg:grid-cols-12 items-stretch">
          {/* Left: About & Approach */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="rounded-3xl border border-gold/30 bg-white/95 p-7 sm:p-10 shadow-soft">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-gold/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-deep">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>About Vedanta Siksha Gurukul (VSGI)</span>
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl text-plum">
                Reviving India&rsquo;s Ancient Vedic Sciences for Modern Education
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-charcoal/85">
                <strong className="font-semibold text-plum">Vedanta Siksha Gurukul</strong> is an
                academy dedicated to reviving India&rsquo;s ancient Vedic sciences and bringing them
                into modern education and professional practice. We teach teachers, professionals,
                and life-transformation practitioners to apply these time-tested tools so they can
                guide students toward their desired goals.
              </p>

              {/* Our Approach */}
              <div className="mt-8 rounded-2xl border border-gold/25 bg-cream/45 p-6">
                <h3 className="font-display text-2xl text-plum font-medium">Our Approach</h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-charcoal/85">
                  We combine authentic Vedic wisdom with practical pedagogy and experiential
                  learning. Every course is designed to be applied, whether in a classroom, a
                  counselling session, or a coaching practice.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Our Promise + Founder Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {/* Our Promise Royal Blue Card */}
            <div className="rounded-3xl border border-gold/35 bg-gradient-to-br from-plum-deep via-plum to-plum-darkest p-7 sm:p-9 text-ivory shadow-luxury">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gold-light">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Our Promise</span>
              </span>
              <blockquote className="mt-5 font-display text-2xl sm:text-[1.75rem] italic leading-snug text-ivory">
                &ldquo;At Vedanta Siksha Gurukul, we do not simply teach subjects. We cultivate
                educators and practitioners who transform lives.&rdquo;
              </blockquote>
              <p className="mt-5 text-xs sm:text-sm text-gold-light/90 font-medium">
                Gurukul of the Mind, Energy, and Destiny.
              </p>
            </div>

            {/* Founder & Principal Mentor Card */}
            <div className="rounded-3xl border border-gold/30 bg-white/95 p-6 shadow-soft flex items-center gap-5">
              <div className="w-20 sm:w-24 shrink-0">
                <Portrait src={s.portraitUrl} aspect="aspect-[4/5]" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-deep">
                  Founder &amp; Principal Mentor
                </span>
                <h3 className="mt-0.5 font-display text-xl sm:text-2xl text-plum font-medium">
                  Dr. Anameka S Panda
                </h3>
                <p className="mt-1 text-xs text-charcoal/75 leading-relaxed">
                  15+ years integrating Vedic Astrology, Vastu, Graphology &amp; Energy Healing into
                  transformational practice.
                </p>
                <Link
                  href="/about"
                  className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-plum hover:text-gold-deep"
                >
                  <span>Meet Dr. Anameka</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Teach — 6 Vedic Sciences */}
      <section className="section bg-cream/60 border-y border-gold/25">
        <div className="container-x">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-xs uppercase tracking-widest font-semibold text-gold-deep">
              Sacred Curriculum
            </span>
            <h2 className="mt-2 font-display text-plum">What We Teach at VSGI</h2>
            <p className="mt-3 text-sm sm:text-base text-charcoal/80">
              Six time-tested disciplines of Indian heritage taught through authentic, experiential
              learning—available in both Online Live and Offline In-Person batches.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
            {disciplinesTaught.map(({ title, description, icon: Icon, href, badge }) => (
              <article
                key={title}
                className="group flex flex-col justify-between rounded-3xl border border-gold/30 bg-white/95 p-6 sm:p-7 shadow-soft transition-all duration-300 hover:border-gold hover:shadow-gold-glow hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl border border-gold/35 bg-cream text-gold-deep transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-6 w-6" strokeWidth={1.6} />
                    </div>
                    <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] font-semibold text-gold-deep">
                      {badge}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-medium text-plum group-hover:text-gold-deep transition-colors">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/80">{description}</p>
                </div>

                <div className="mt-6 border-t border-gold/20 pt-4 flex items-center justify-between">
                  <Link
                    href={href}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-plum hover:text-gold-deep transition-colors"
                  >
                    <span>Explore Courses</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a
                    href={waLink(`Namaste Dr. Anameka, I would like to learn more about "${title}" at Vedanta Siksha Gurukul International (VSGI).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-whatsapp-dark hover:underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5 fill-current" />
                    <span>Inquire</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="section bg-ivory">
        <div className="container-x">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-xs uppercase tracking-widest font-semibold text-gold-deep">
              Community &amp; Learners
            </span>
            <h2 className="mt-2 font-display text-plum">Who We Serve</h2>
            <p className="mt-3 text-sm sm:text-base text-charcoal/80">
              Transforming Teachers. Empowering Students. Reviving Vedic Sciences.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3 items-stretch">
            {whoWeServe.map(({ title, description, icon: Icon, tag }) => (
              <div
                key={title}
                className="flex flex-col justify-between rounded-3xl border border-gold/30 bg-white/95 p-7 shadow-soft transition-all duration-300 hover:border-gold hover:shadow-gold-glow hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl border border-gold/35 bg-cream text-gold-deep">
                      <Icon className="h-6 w-6" strokeWidth={1.6} />
                    </div>
                    <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] font-semibold text-gold-deep">
                      {tag}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-medium text-plum">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/80">{description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-gold/20 flex items-center gap-2 text-xs font-semibold text-gold-deep">
                  <CheckCircle2 className="h-4 w-4 text-gold-deep shrink-0" />
                  <span>Online &amp; Offline Mentorship Available</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision, Mission & Five Core Pillars */}
      <VedantaGurukulVision showExploreLink={false} />

      {/* Direct Action Band */}
      <CtaBand
        title="Begin Your Journey with Vedanta Siksha Gurukul International"
        body="Explore our upcoming Online and Offline certification batches in Handwriting Science, Numerology, Vastu Shastra, Wristwatch Therapy, Scientific Logo Analysis, and Panchkosha Vigyan."
      />
    </>
  );
}
