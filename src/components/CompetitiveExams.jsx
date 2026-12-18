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
    <div className="bg-[#F7F9FC] min-h-screen">
      <SEO
        title="Competitive Examination Coaching (UPSC, KPSC, Banking, SSC, Railways, CA) | Sri Vidya Chetana"
        description="Integrated coaching academy at Sri Vidya Chetana Degree College for UPSC IAS/IPS, KPSC KAS, Banking PO/Clerk, SSC CGL/CHSL, RRB Railways, and CA Foundation alongside degree studies."
        canonical="https://srividyachetana.in/competitive-exams"
        breadcrumbs={[
          { name: "Home", url: "https://srividyachetana.in/" },
          { name: "Competitive Exams", url: "https://srividyachetana.in/competitive-exams" }
        ]}
      />

      {/* Hero Header */}
      <section className="bg-[#14213D] text-white border-b border-white/10 py-14 sm:py-20">
        <div className="container-site">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#13B8A6] text-xs font-mono font-medium uppercase tracking-wider bg-white/5 border border-white/15 px-3.5 py-1 rounded-full">
              Career Integration Academy
            </span>
            <h1 className="fluid-h1 text-white">Competitive Examination Coaching</h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              At Sri Vidya Chetana Degree College, university undergraduate education is integrated with result-oriented competitive examination coaching, empowering students to graduate with both a degree and career readiness.
            </p>
          </div>
        </div>
      </section>

      <div className="container-site py-10 sm:py-14 space-y-12">
        {/* Category Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5EAF1] pb-6">
          <p className="text-xs sm:text-sm font-medium text-[#475569]">
            Showing <span className="font-bold text-[#14213D]">{filteredStreams.length}</span>{" "}
            {filteredStreams.length === 1 ? "coaching stream" : "coaching streams"}
          </p>

          <div className="flex overflow-x-auto scrollbar-none items-center gap-1.5 bg-[#FFFFFF] p-1.5 rounded-[12px] border border-[#E5EAF1] max-w-full shrink-0">
            {categories.map((cat) => (
              <button
                type="button"
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 rounded-[8px] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                  activeCategory === cat.id
                    ? "bg-[#3157D5] text-white"
                    : "text-[#475569] hover:text-[#14213D] hover:bg-[#F7F9FC]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Coaching Streams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredStreams.map((stream) => {
            const IconComp = stream.icon;
            return (
              <article
                key={stream.id}
                className="academic-card flex flex-col justify-between overflow-hidden"
              >
                <div className="p-6 sm:p-7 space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-11 h-11 rounded-[10px] bg-[#F7F9FC] text-[#3157D5] border border-[#E5EAF1] flex items-center justify-center shrink-0">
                      <IconComp size={20} />
                    </div>
                    <span className="text-[11px] font-mono font-medium px-3 py-1 bg-[#F7F9FC] text-[#3157D5] border border-[#E5EAF1] rounded-full">
                      {stream.badge}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="text-lg sm:text-xl font-bold text-[#14213D] font-display leading-snug">
                      {stream.title}
                    </h2>
                    <p className="text-xs font-semibold text-[#13B8A6] text-left">
                      {stream.subTitle}
                    </p>
                    <p className="text-xs sm:text-sm text-[#475569] pt-1 leading-relaxed text-left">
                      {stream.description}
                    </p>
                  </div>

                  {/* Key Highlights */}
                  <div className="space-y-2.5 border-t border-[#E5EAF1] pt-4">
                    <p className="text-[11px] font-mono font-medium text-[#68758A] uppercase tracking-wider text-left">
                      Key Highlights
                    </p>
                    <ul className="space-y-2">
                      {stream.features.map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-[#475569] leading-snug"
                        >
                          <CheckCircle size={15} className="text-[#13B8A6] shrink-0 mt-0.5" />
                          <span className="text-left">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Duration & Target Exams */}
                  <div className="bg-[#F7F9FC] p-3.5 rounded-[12px] border border-[#E5EAF1] space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#14213D]">
                      <Clock size={14} className="text-[#3157D5] shrink-0" />
                      <span>Duration: {stream.duration}</span>
                    </div>
                    <p className="text-[11px] text-[#475569] text-left leading-snug">
                      <span className="font-semibold text-[#202B3C]">Target Exams: </span>
                      {stream.targetExams.join(", ")}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link to="/admissions" className="btn-primary w-full text-xs">
                    <span>Enroll for Coaching</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Abyasa & Gurukul Sankalpa Spotlight */}
        <section aria-labelledby="special-batches-heading" className="space-y-6">
          <div className="space-y-2">
            <span className="inline-block text-[#3157D5] text-xs font-mono font-medium uppercase tracking-wider bg-[#FFFFFF] border border-[#E5EAF1] px-3.5 py-1 rounded-full">
              Dedicated Foundation Batches
            </span>
            <h2 id="special-batches-heading" className="fluid-h2 text-[#14213D]">
              Abyasa &amp; Gurukul Sankalpa Programmes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="academic-card p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-medium uppercase tracking-wider text-[#3157D5] bg-[#F7F9FC] border border-[#E5EAF1] px-3 py-1 rounded-full">
                  <BookOpen size={13} />
                  <span>1-Year Foundation</span>
                </span>
                <h3 className="text-xl font-bold text-[#14213D] font-display">
                  Abyasa 1-Year NCERT Batch
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed text-left">
                  Abyasa 1-Year NCERT Class 6th–12th baseline coaching designed to build strong conceptual fundamentals for UPSC, KPSC, Banking, and SSC competitive examinations.
                </p>
              </div>
              <Link
                to="/courses/abyasa-ncert"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#3157D5] hover:text-[#2546B8] transition-colors"
              >
                <span>View Abyasa Batch Details</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="academic-card p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-medium uppercase tracking-wider text-[#13B8A6] bg-[#F7F9FC] border border-[#E5EAF1] px-3 py-1 rounded-full">
                  <Layers size={13} />
                  <span>3-Year Integrated</span>
                </span>
                <h3 className="text-xl font-bold text-[#14213D] font-display">
                  Gurukul Sankalpa 3-Year Batch
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed text-left">
                  Gurukul Sankalpa 3-Year complete Civil Services roadmap integrating undergraduate degree education with structured competitive preparation and career skills under the Trishul Learning Model.
                </p>
              </div>
              <Link
                to="/courses/gurukul-sankalpa"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#3157D5] hover:text-[#2546B8] transition-colors"
              >
                <span>View Gurukul Sankalpa Details</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* TRISHUL Learning Model CTA Banner */}
        <div className="bg-[#14213D] text-white rounded-[22px] p-7 sm:p-10 lg:p-12 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block bg-white/5 text-[#13B8A6] border border-white/15 px-3.5 py-1 rounded-full text-xs font-mono font-medium uppercase tracking-wider">
              TRISHUL Learning Model
            </span>
            <h2 className="fluid-h3 text-white">
              University Degree + Competitive Exam Prep + Employability Skills
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed text-left">
              Don't wait until graduation to start your competitive exam preparation. Save 2-3 crucial post-college years by training concurrently during your degree years.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link
              to="/courses"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold px-5 py-3 rounded-[10px] transition-colors text-xs sm:text-sm min-h-[44px]"
            >
              <span>Explore Courses</span>
            </Link>
            <Link to="/admissions" className="btn-primary w-full sm:w-auto">
              <span>Apply Now for Integrated Batch</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
