import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Award,
  CheckCircle,
  ArrowRight,
  GraduationCap,
  Clock,
  Target,
  ShieldCheck,
  BookOpen,
  Layers
} from "lucide-react";
import SEO from "./SEO.jsx";

export default function CompetitiveExams() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Coaching Streams" },
    { id: "civil-services", name: "UPSC & KPSC (IAS / KAS)" },
    { id: "banking-ssc", name: "Banking & SSC" },
    { id: "railways", name: "Railway Recruitment" },
    { id: "ca-foundation", name: "CA Foundation" },
    { id: "integrated-batches", name: "Integrated Batches" }
  ];

  const examStreams = [
    {
      id: "civil-services",
      title: "UPSC & KPSC Civil Services Academy",
      subTitle: "IAS, IPS, IFS & KAS Administrative Services",
      description:
        "Comprehensive foundation and advanced coaching for Civil Services examinations integrated into daily undergraduate college schedules.",
      badge: "Flagship Program",
      icon: Target,
      features: [
        "Daily NCERT syllabus coverage & conceptual clarity sessions",
        "Answer writing drills evaluated by retired IAS/KAS officers",
        "Current Affairs analysis with daily newspaper reading sessions",
        "Dedicated competitive exam library with 5,000+ reference volumes",
        "Mock interview boards panelled by senior administrative leaders"
      ],
      targetExams: [
        "UPSC CSE (IAS/IPS/IFS)",
        "KPSC KAS (Gazetted Probationers)",
        "FDA / SDA / PSI Exams"
      ],
      duration: "3-Year Integrated / 1-Year Foundation"
    },
    {
      id: "banking-ssc",
      title: "Banking & Staff Selection Commission (SSC)",
      subTitle: "SBI PO/Clerk, IBPS, SSC CGL & CHSL",
      description:
        "High-speed quantitative aptitude, reasoning shortcuts, English proficiency, and computer-based mock testing to crack banking and central government posts.",
      badge: "High Placement Rate",
      icon: Award,
      features: [
        "Shortcut speed-math drills & quantitative problem solving",
        "Daily computer-based test (CBT) simulations in dedicated labs",
        "Banking awareness & financial sector current updates",
        "Regular sectional mock tests with detailed analytics",
        "Specialized interview preparation for Probationary Officer cadres"
      ],
      targetExams: [
        "SBI PO & Clerk",
        "IBPS PO & RRB",
        "SSC CGL / CHSL",
        "RBI Assistant & Grade B"
      ],
      duration: "Integrated with B.Com / B.Sc / BBA"
    },
    {
      id: "railways",
      title: "Railway Recruitment Board (RRB) Training",
      subTitle: "RRB NTPC, Group D & Assistant Station Master",
      description:
        "Structured syllabus training covering general science, mathematics, reasoning, and general awareness for Indian Railway technical and non-technical exams.",
      badge: "Popular Stream",
      icon: ShieldCheck,
      features: [
        "Focused study sheets on General Science and Applied Physics",
        "Exam-oriented objective mock test series",
        "Previous 10-year RRB question paper analysis",
        "Time-management strategies for Online CBT I & II"
      ],
      targetExams: [
        "RRB NTPC (Graduate Posts)",
        "RRB Junior Engineer",
        "RRB Assistant Loco Pilot"
      ],
      duration: "Integrated Coaching"
    },
    {
      id: "ca-foundation",
      title: "Chartered Accountancy (CA Foundation)",
      subTitle: "ICAI Professional Course Tutoring",
      description:
        "Dedicated morning and evening tutoring for commerce scholars aiming to clear CA Foundation in their first attempt along with B.Com degree studies.",
      badge: "Professional Track",
      icon: GraduationCap,
      features: [
        "Principles and Practice of Accounting intensive lectures",
        "Mercantile & Corporate Laws exam-focused coaching",
        "Quantitative Aptitude, Logical Reasoning & Statistics drills",
        "Articleship placement support with accredited audit firms"
      ],
      targetExams: [
        "ICAI CA Foundation",
        "CA Intermediate Foundation Prep",
        "CMA Foundation"
      ],
      duration: "1-Year Batch (Parallel with B.Com Year 1)"
    },
    {
      id: "integrated-batches",
      title: "Abyasa & Gurukul Sankalpa Special Batches",
      subTitle: "Exclusive NCERT & Integrated Degree Coaching",
      description:
        "Our landmark multi-year programs designed to build unbeatable competitive fundamentals from day one of collegiate education.",
      badge: "Recommended",
      icon: Layers,
      features: [
        "Abyasa 1-Year NCERT Class 6th-12th baseline coaching",
        "Gurukul Sankalpa 3-Year complete Civil Services roadmap",
        "Trishul Learning Model: Degree + Competitive Prep + Career Skills",
        "Merit scholarships up to 100% tuition concession"
      ],
      targetExams: ["All UPSC, KPSC, Banking & SSC Competitive Frameworks"],
      duration: "1 Year & 3 Year Options"
    }
  ];

  const filteredStreams =
    activeCategory === "all"
      ? examStreams
      : examStreams.filter((s) => s.id === activeCategory);

  return (
    <div className="bg-slate-50 min-h-screen">
      <SEO
        title="Competitive Examination Coaching (UPSC, KPSC, Banking, SSC, Railways, CA) | Sri Vidya Chetana"
        description="Integrated coaching academy at Sri Vidya Chetana Degree College for UPSC IAS/IPS, KPSC KAS, Banking PO/Clerk, SSC CGL/CHSL, RRB Railways, and CA Foundation alongside degree studies."
        canonical="https://srividyachetana.in/competitive-exams"
        breadcrumbs={[
          { name: "Home", url: "https://srividyachetana.in/" },
          { name: "Competitive Exams", url: "https://srividyachetana.in/competitive-exams" }
        ]}
      />

      {/* ===================================================================== */}
      {/* 1. HERO HEADER                                                        */}
      {/* ===================================================================== */}
      <section className="bg-[#0B192C] text-white border-b border-amber-400/20 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#FBBF24] text-[11px] font-extrabold tracking-[0.2em] uppercase bg-amber-400/10 border border-amber-400/30 px-4 py-1.5 rounded-full">
              CAREER INTEGRATION ACADEMY
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
              Competitive Examination Coaching
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              At Sri Vidya Chetana Degree College, university undergraduate education is integrated with result-oriented competitive examination coaching, empowering students to graduate with both a degree and career readiness.
            </p>
            <div className="w-16 h-1 bg-[#FBBF24] mx-auto rounded-full" />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        {/* ===================================================================== */}
        {/* 2. CATEGORY FILTERS                                                   */}
        {/* ===================================================================== */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <p className="text-xs sm:text-sm font-semibold text-slate-600">
            Showing <span className="font-extrabold text-[#1E3A8A]">{filteredStreams.length}</span>{" "}
            {filteredStreams.length === 1 ? "coaching stream" : "coaching streams"}
          </p>

          <div className="flex overflow-x-auto scrollbar-none items-center gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 shadow-xs max-w-full shrink-0">
            {categories.map((cat) => (
              <button
                type="button"
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                  activeCategory === cat.id
                    ? "bg-[#1E3A8A] text-[#FBBF24] shadow-xs"
                    : "text-slate-600 hover:text-[#1E3A8A] hover:bg-slate-50"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* ===================================================================== */}
        {/* 3. COACHING STREAMS GRID                                              */}
        {/* ===================================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredStreams.map((stream) => {
            const IconComp = stream.icon;
            return (
              <article
                key={stream.id}
                className="academic-card flex flex-col justify-between overflow-hidden group"
              >
                <div className="p-6 sm:p-7 space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-11 h-11 rounded-xl bg-amber-50 text-[#1E3A8A] border border-amber-200/80 flex items-center justify-center shrink-0">
                      <IconComp size={22} />
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-3 py-1 bg-amber-50 text-[#1E3A8A] border border-amber-200 rounded-full">
                      {stream.badge}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#1E3A8A] font-display leading-snug">
                      {stream.title}
                    </h2>
                    <p className="text-xs font-bold text-amber-700 text-left">
                      {stream.subTitle}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 pt-1 leading-relaxed text-left">
                      {stream.description}
                    </p>
                  </div>

                  {/* Key Highlights */}
                  <div className="space-y-2.5 border-t border-slate-100 pt-4">
                    <p className="text-[11px] font-extrabold text-slate-800 uppercase tracking-wider text-left">
                      Key Highlights
                    </p>
                    <ul className="space-y-2">
                      {stream.features.map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-slate-600 leading-snug"
                        >
                          <CheckCircle size={15} className="text-emerald-600 shrink-0 mt-0.5" />
                          <span className="text-left">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Duration & Target Exams */}
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/70 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A]">
                      <Clock size={14} className="text-[#F59E0B] shrink-0" />
                      <span>Duration: {stream.duration}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 text-left leading-snug">
                      <span className="font-bold text-slate-800">Target Exams: </span>
                      {stream.targetExams.join(", ")}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    to="/admissions"
                    className="w-full bg-[#1E3A8A] hover:bg-[#0B192C] text-[#FBBF24] font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors text-xs min-h-[44px]"
                  >
                    <span>Enroll for Coaching</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* ===================================================================== */}
        {/* 4. ABYASA & GURUKUL SANKALPA SPOTLIGHT                                */}
        {/* ===================================================================== */}
        <section aria-labelledby="special-batches-heading" className="space-y-6">
          <div className="space-y-2">
            <span className="inline-block text-[#1E3A8A] text-[11px] font-extrabold tracking-[0.18em] uppercase bg-amber-50 border border-amber-300/80 px-3.5 py-1 rounded-full">
              DEDICATED FOUNDATION BATCHES
            </span>
            <h2
              id="special-batches-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#1E3A8A] font-display"
            >
              Abyasa &amp; Gurukul Sankalpa Programmes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="academic-card p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                    <BookOpen size={13} />
                    <span>1-Year Foundation</span>
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-[#1E3A8A] font-display">
                  Abyasa 1-Year NCERT Batch
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-left">
                  Abyasa 1-Year NCERT Class 6th–12th baseline coaching designed to build strong conceptual fundamentals for UPSC, KPSC, Banking, and SSC competitive examinations.
                </p>
              </div>
              <Link
                to="/courses/abyasa-ncert"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#1E3A8A] hover:text-amber-600 transition-colors"
              >
                <span>View Abyasa Batch Details</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="academic-card p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#1E3A8A] bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
                    <Layers size={13} />
                    <span>3-Year Integrated</span>
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-[#1E3A8A] font-display">
                  Gurukul Sankalpa 3-Year Batch
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-left">
                  Gurukul Sankalpa 3-Year complete Civil Services roadmap integrating undergraduate degree education with structured competitive preparation and career skills under the Trishul Learning Model.
                </p>
              </div>
              <Link
                to="/courses/gurukul-sankalpa"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#1E3A8A] hover:text-amber-600 transition-colors"
              >
                <span>View Gurukul Sankalpa Details</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 5. TRISHUL LEARNING MODEL CTA BANNER                                  */}
        {/* ===================================================================== */}
        <div className="bg-[#0B192C] text-white rounded-2xl p-7 sm:p-10 lg:p-12 border border-amber-400/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block bg-amber-400/15 text-[#FBBF24] border border-amber-400/30 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider">
              TRISHUL Learning Model
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              University Degree + Competitive Exam Prep + Employability Skills
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed text-left">
              Don't wait until graduation to start your competitive exam preparation. Save 2-3 crucial post-college years by training concurrently during your degree years.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link
              to="/courses"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold px-5 py-3.5 rounded-xl transition-colors text-xs sm:text-sm min-h-[44px]"
            >
              <span>Explore Courses</span>
            </Link>
            <Link
              to="/admissions"
              className="inline-flex items-center justify-center gap-2 bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B192C] font-extrabold px-6 py-3.5 rounded-xl transition-colors text-xs sm:text-sm min-h-[44px]"
            >
              <span>Apply Now for Integrated Batch</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
