import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  PenLine,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { waLink } from "@/lib/env";

const launchHighlights = [
  {
    title: "Scientific Penmanship & Brain-Hand Rewiring",
    body: "Master ergonomic pen grip, stroke geometry, pressure balance, baseline stability, and effortless writing speed.",
  },
  {
    title: "Graphotherapy & Emotional Cue Decoding",
    body: "Spot hidden anxiety, concentration blocks, impulsivity, or fatigue in strokes—and prescribe simple corrective exercises.",
  },
  {
    title: "Signature & Subconscious Confidence Alignment",
    body: "Learn how signature angles, underlines, and letter zones shape personal poise, authority, and decision clarity.",
  },
  {
    title: "Pedagogy & Career-Ready Coaching Toolkit",
    body: "Complete step-by-step teaching methodology for children, teens, and adults—empowering teachers & homemakers to coach.",
  },
];

const quickFacts = [
  { icon: Users, label: "Open to Everyone", value: "Teachers, Homemakers, Principals, Professionals & Students" },
  { icon: BookOpen, label: "Learning Modes", value: "Online Live Interactive + Offline In-Person (Bhubaneswar)" },
  { icon: Award, label: "Accreditation", value: "VSGI • IVARC (Regd) • ISO 9001-2015 Certified" },
];

export function HandwritingMasterySpotlight() {
  return (
    <section className="section bg-ivory">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] border border-gold/45 bg-gradient-to-br from-plum-deep via-plum to-plum-darkest p-6 sm:p-10 lg:p-12 text-ivory shadow-luxury">
          {/* Ambient golden radial glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-gold/15 blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gold/10 blur-[100px]" />

          <div className="relative z-10 grid gap-10 lg:grid-cols-12 items-center">
            {/* Left Column: Launch Announcement, Title & CTAs */}
            <div className="lg:col-span-6 space-y-5">
              {/* Live Pulsing Launch Badge */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold bg-gold/20 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-light shadow-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-light opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-light" />
                  </span>
                  <span>Now Launching • Admissions Open</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-gold/30 bg-white/5 px-3 py-1 text-[11px] font-medium text-ivory/85">
                  <GraduationCap className="h-3.5 w-3.5 text-gold-light" />
                  <span>VSGI Flagship Certification</span>
                </span>
              </div>

              <div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] text-ivory">
                  Handwriting Mastery Certification
                </h2>
                <p className="mt-2.5 font-display text-lg sm:text-xl italic text-gold-light">
                  Transform Penmanship, Subconscious Focus &amp; Teaching Mastery
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-ivory/85">
                A comprehensive, universally accessible certification by{" "}
                <strong className="text-gold-light font-semibold">Dr. Anameka S Panda</strong> &amp;{" "}
                <strong className="text-gold-light font-semibold">Vedanta Siksha Gurukul International (VSGI)</strong>.
                Designed from scratch for school teachers, homemakers, principals, working professionals,
                and students who want to master the complete science of handwriting and graphotherapy.
              </p>

              {/* Quick Facts Strip */}
              <div className="grid gap-3 pt-1">
                {quickFacts.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-start gap-3 rounded-2xl border border-gold/25 bg-white/5 px-4 py-3 backdrop-blur-sm"
                  >
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold-light mt-0.5">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-light/90">
                        {label}
                      </p>
                      <p className="text-xs sm:text-sm text-ivory/90 leading-snug">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <Link
                  href="/programmes/handwriting-mastery-certification"
                  className="btn-gold group justify-center text-center shadow-gold"
                >
                  <span>View Full Curriculum &amp; Details</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <a
                  href={waLink(
                    "Namaste Dr. Anameka, I saw the newly launching Handwriting Mastery Certification (CERTIFY) on anamekavsgi.com and would like to know the batch dates and enrollment details."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp justify-center text-center shadow-md"
                >
                  <MessageCircle className="h-4 w-4 fill-current" />
                  <span>Enrol on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Column: Key Launch Highlights Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-gold/35 bg-ivory p-6 sm:p-8 text-charcoal shadow-soft">
                <div className="flex items-center justify-between gap-2 border-b border-gold/25 pb-4 mb-5">
                  <div className="flex items-center gap-2.5">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-plum text-gold-light">
                      <PenLine className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-gold-deep">
                        Course Highlights
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-medium text-plum leading-tight">
                        What You Will Master
                      </h3>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-gold/15 border border-gold/30 px-2.5 py-1 text-[11px] font-semibold text-gold-deep">
                    <Sparkles className="h-3 w-3" />
                    <span>New Batch</span>
                  </span>
                </div>

                <ul className="space-y-4">
                  {launchHighlights.map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-gold-deep shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-sm sm:text-[0.95rem] text-plum">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                          {item.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Accreditation & Practice Kit Footer */}
                <div className="mt-6 rounded-2xl border border-gold/30 bg-cream/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-5 w-5 text-plum shrink-0" />
                    <p className="text-xs text-plum font-medium leading-snug">
                      Includes Practice Manuals, Live Sample Reviews &amp; Official ISO 9001-2015 Certificate
                    </p>
                  </div>
                  <Link
                    href="/book-consultation?service=handwriting-mastery-certification"
                    className="shrink-0 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-gold-deep hover:text-plum transition-colors"
                  >
                    <span>Reserve Seat</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
