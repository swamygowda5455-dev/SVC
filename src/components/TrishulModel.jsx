import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { BookOpen, Target, TrendingUp, CheckCircle2 } from "lucide-react";

const PILLARS = {
  left: {
    id: "left",
    prongLabel: "Left Prong",
    title: "Competitive Exam Preparation",
    icon: Target,
    summary:
      "Structured coaching integrated into daily degree schedules so students prepare concurrently during their undergraduate years.",
    points: [
      "UPSC Civil Services (IAS / IPS / IFS) & KPSC (KAS)",
      "Banking (SBI / IBPS), SSC (CGL / CHSL) & Railways (RRB)",
      "Chartered Accountancy (CA Foundation) & NCERT Modules"
    ]
  },
  center: {
    id: "center",
    prongLabel: "Centre Prong",
    title: "Academic Excellence",
    icon: BookOpen,
    summary:
      "Comprehensive coverage of the Bengaluru North University undergraduate curriculum with experienced faculty and continuous assessment.",
    points: [
      "B.A., B.Com., B.Sc., BBA & BCA Degree Programmes",
      "Conceptual clarity, regular test series & mentorship",
      "Strong foundation for higher education & public service"
    ]
  },
  right: {
    id: "right",
    prongLabel: "Right Prong",
    title: "Career & Skill Development",
    icon: TrendingUp,
    summary:
      "Industry-relevant employability training that equips graduates for corporate careers, entrepreneurship, and leadership.",
    points: [
      "Communication, English proficiency & leadership skills",
      "Digital literacy, aptitude training & workplace readiness",
      "Career guidance, internships & placement assistance"
    ]
  }
};

function PillarCard({ pillar, activeProng, setActiveProng, delay = 0, reducedMotion }) {
  const IconComp = pillar.icon;
  const isActive = activeProng === pillar.id;

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: reducedMotion ? 0 : delay, ease: "easeOut" }}
      onMouseEnter={() => setActiveProng(pillar.id)}
      onMouseLeave={() => setActiveProng(null)}
      onFocus={() => setActiveProng(pillar.id)}
      onBlur={() => setActiveProng(null)}
      tabIndex={0}
      className={`w-full min-w-0 rounded-[16px] bg-[#FFFFFF] p-6 border transition-all duration-200 text-left focus:outline-none ${
        isActive
          ? "border-[#3157D5] shadow-[0_12px_32px_rgba(20,33,61,0.09)] ring-1 ring-[#3157D5]/20"
          : "border-[#E5EAF1] shadow-[0_4px_20px_rgba(20,33,61,0.05)] hover:border-[#CBD5E1]"
      }`}
    >
      <div className="flex items-start gap-3.5 mb-3">
        <div
          className={`w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0 border transition-colors duration-200 ${
            isActive
              ? "bg-[#3157D5] text-white border-[#3157D5]"
              : "bg-[#F7F9FC] text-[#3157D5] border-[#E5EAF1]"
          }`}
        >
          <IconComp size={19} />
        </div>
        <div className="min-w-0">
          <span className="block text-[11px] font-mono font-medium uppercase tracking-wider text-[#13B8A6]">
            {pillar.prongLabel}
          </span>
          <h3 className="text-base font-bold text-[#14213D] font-display leading-snug mt-0.5">
            {pillar.title}
          </h3>
        </div>
      </div>

      <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mb-3.5 text-left">
        {pillar.summary}
      </p>

      <ul className="space-y-2 border-t border-[#E5EAF1] pt-3">
        {pillar.points.map((pt, idx) => (
          <li key={idx} className="flex items-start gap-2 text-xs text-[#202B3C] font-medium">
            <CheckCircle2 size={14} className="text-[#13B8A6] shrink-0 mt-0.5" />
            <span className="leading-snug text-left">{pt}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function TrishulArtwork({ activeProng, setActiveProng, reducedMotion }) {
  const drawTransition = (delay, duration = 0.6) =>
    reducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: [0.22, 1, 0.36, 1] };

  return (
    <svg
      viewBox="0 0 320 430"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Traditional three-pronged Trishul representing Competitive Exam Preparation, Academic Excellence, and Career and Skill Development"
    >
      <defs>
        <linearGradient id="trishulCobalt" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3157D5" />
          <stop offset="100%" stopColor="#2546B8" />
        </linearGradient>

        <linearGradient id="trishulInk" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1E3054" />
          <stop offset="100%" stopColor="#14213D" />
        </linearGradient>

        <linearGradient id="trishulTeal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#13B8A6" />
          <stop offset="100%" stopColor="#3157D5" />
        </linearGradient>
      </defs>

      {/* Subtle Ground Shadow */}
      <ellipse cx="160" cy="416" rx="46" ry="6" fill="#14213D" opacity="0.07" />

      {/* 1. CONTINUOUS CENTRAL SHAFT (Base Finial -> Unified Head Junction) */}
      <motion.path
        d="M160 404 L160 206"
        stroke="url(#trishulInk)"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
        initial={reducedMotion ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={drawTransition(0.05, 0.6)}
      />
      <motion.path
        d="M160 400 L160 208"
        stroke="url(#trishulTeal)"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        initial={reducedMotion ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={drawTransition(0.15, 0.55)}
      />

      {/* Base Finial (Traditional Pommel) */}
      <motion.g
        initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={drawTransition(0.1, 0.35)}
        style={{ transformOrigin: "160px 404px" }}
      >
        <rect x="146" y="394" width="28" height="6" rx="3" fill="#3157D5" />
        <path
          d="M151 400 L169 400 L160 416 Z"
          fill="url(#trishulInk)"
          stroke="#13B8A6"
          strokeWidth="1.5"
        />
      </motion.g>

      {/* 2. LEFT PRONG (Originates at Unified Junction x=160, y=206) */}
      <motion.g
        onMouseEnter={() => setActiveProng("left")}
        onMouseLeave={() => setActiveProng(null)}
        className="cursor-pointer"
        initial={reducedMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={drawTransition(0.3, 0.4)}
      >
        <path
          d="M156 208 C118 202, 92 178, 86 132 L86 98 L77 104 L86 72 L95 104 L88 98 L93 132 C98 170, 122 190, 158 196 Z"
          fill={activeProng === "left" ? "url(#trishulCobalt)" : "url(#trishulInk)"}
          stroke={activeProng === "left" ? "#13B8A6" : "#3157D5"}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <motion.path
          d="M157 202 C119 196, 94 174, 88 130 L86 76"
          stroke="#13B8A6"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          initial={reducedMotion ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={drawTransition(0.35, 0.55)}
        />
      </motion.g>

      {/* 3. RIGHT PRONG (Symmetrical Mirror from Unified Junction 160, 206) */}
      <motion.g
        onMouseEnter={() => setActiveProng("right")}
        onMouseLeave={() => setActiveProng(null)}
        className="cursor-pointer"
        initial={reducedMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={drawTransition(0.3, 0.4)}
      >
        <path
          d="M164 208 C202 202, 228 178, 234 132 L234 98 L243 104 L234 72 L225 104 L232 98 L227 132 C222 170, 198 190, 162 196 Z"
          fill={activeProng === "right" ? "url(#trishulCobalt)" : "url(#trishulInk)"}
          stroke={activeProng === "right" ? "#13B8A6" : "#3157D5"}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <motion.path
          d="M163 202 C201 196, 226 174, 232 130 L234 76"
          stroke="#13B8A6"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          initial={reducedMotion ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={drawTransition(0.35, 0.55)}
        />
      </motion.g>

      {/* 4. CENTRE PRONG (Directly continuous from Unified Junction y=206) */}
      <motion.g
        onMouseEnter={() => setActiveProng("center")}
        onMouseLeave={() => setActiveProng(null)}
        className="cursor-pointer"
        initial={reducedMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={drawTransition(0.4, 0.45)}
      >
        <path
          d="M154 204 L154 128 L143 114 L160 20 L177 114 L166 128 L166 204 Z"
          fill={activeProng === "center" ? "url(#trishulCobalt)" : "url(#trishulInk)"}
          stroke={activeProng === "center" ? "#13B8A6" : "#3157D5"}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <motion.path
          d="M160 200 L160 28"
          stroke="#13B8A6"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
          initial={reducedMotion ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={drawTransition(0.45, 0.5)}
        />
      </motion.g>

      {/* 5. UNIFIED CENTRAL COLLAR / JUNCTION RINGS */}
      <motion.g
        initial={reducedMotion ? false : { opacity: 0, scaleX: 0.7 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={drawTransition(0.28, 0.35)}
        style={{ transformOrigin: "160px 206px" }}
      >
        <rect x="144" y="194" width="32" height="8" rx="4" fill="#3157D5" />
        <rect
          x="140"
          y="204"
          width="40"
          height="9"
          rx="4.5"
          fill="url(#trishulInk)"
          stroke="#13B8A6"
          strokeWidth="1.5"
        />
        <rect x="147" y="215" width="26" height="6" rx="3" fill="#3157D5" />
      </motion.g>
    </svg>
  );
}

export default function TrishulModel() {
  const [activeProng, setActiveProng] = useState(null);
  const reducedMotion = useReducedMotion();

  return (
    <div className="w-full max-w-6xl mx-auto overflow-hidden">
      {/* Desktop Layout (>= lg): Centre Pillar Top, Left & Right Flanking Central Trishul */}
      <div className="hidden lg:block space-y-2">
        <div className="flex flex-col items-center">
          <div className="w-full max-w-md">
            <PillarCard
              pillar={PILLARS.center}
              activeProng={activeProng}
              setActiveProng={setActiveProng}
              delay={0.5}
              reducedMotion={reducedMotion}
            />
          </div>
          <div className="w-px h-6 bg-[#CBD5E1]" />
        </div>

        <div className="grid grid-cols-12 gap-5 items-center">
          <div className="col-span-4 min-w-0 flex items-center">
            <div className="flex-1 min-w-0">
              <PillarCard
                pillar={PILLARS.left}
                activeProng={activeProng}
                setActiveProng={setActiveProng}
                delay={0.35}
                reducedMotion={reducedMotion}
              />
            </div>
            <div className="w-4 h-px bg-[#CBD5E1] shrink-0" />
          </div>

          <div className="col-span-4 min-w-0 flex justify-center">
            <div className="w-full max-w-[270px] xl:max-w-[300px]">
              <TrishulArtwork
                activeProng={activeProng}
                setActiveProng={setActiveProng}
                reducedMotion={reducedMotion}
              />
            </div>
          </div>

          <div className="col-span-4 min-w-0 flex items-center">
            <div className="w-4 h-px bg-[#CBD5E1] shrink-0" />
            <div className="flex-1 min-w-0">
              <PillarCard
                pillar={PILLARS.right}
                activeProng={activeProng}
                setActiveProng={setActiveProng}
                delay={0.65}
                reducedMotion={reducedMotion}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tablet & Mobile Layout (< lg): Prominent Trishul Top + 3 Stacked/Grid Pillars */}
      <div className="lg:hidden space-y-6">
        <div className="flex justify-center">
          <div className="w-full max-w-[220px] sm:max-w-[260px]">
            <TrishulArtwork
              activeProng={activeProng}
              setActiveProng={setActiveProng}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <PillarCard
            pillar={PILLARS.left}
            activeProng={activeProng}
            setActiveProng={setActiveProng}
            delay={0.2}
            reducedMotion={reducedMotion}
          />
          <PillarCard
            pillar={PILLARS.center}
            activeProng={activeProng}
            setActiveProng={setActiveProng}
            delay={0.35}
            reducedMotion={reducedMotion}
          />
          <PillarCard
            pillar={PILLARS.right}
            activeProng={activeProng}
            setActiveProng={setActiveProng}
            delay={0.5}
            reducedMotion={reducedMotion}
          />
        </div>
      </div>
    </div>
  );
}
