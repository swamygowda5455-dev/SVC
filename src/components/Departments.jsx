import React from "react";
import { Link } from "react-router-dom";
import { User, ArrowRight, GraduationCap, BookOpen } from "lucide-react";
import SEO from "./SEO.jsx";

export default function Departments({ departments = [] }) {
  return (
    <section id="departments" className="bg-slate-50 min-h-screen scroll-mt-10">
      <SEO
        title="Academic Departments & Faculty | Sri Vidya Chetana Degree College"
        description="Explore our academic departments: Commerce & Management, Science & Computing, Humanities & Social Sciences, and the Integrated Coaching Academy at Sri Vidya Chetana Degree College."
        canonical="https://srividyachetana.in/departments"
        breadcrumbs={[
          { name: "Home", url: "https://srividyachetana.in/" },
          { name: "Departments", url: "https://srividyachetana.in/departments" }
        ]}
      />

      {/* ===================================================================== */}
      {/* 1. DEPARTMENTS HERO HEADER                                            */}
      {/* ===================================================================== */}
      <div className="bg-[#0B192C] text-white border-b border-amber-400/20 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#FBBF24] text-[11px] font-extrabold tracking-[0.2em] uppercase bg-amber-400/10 border border-amber-400/30 px-4 py-1.5 rounded-full">
              FACULTIES &amp; DIVISIONS
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
              Academic Departments
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              Dedicated academic divisions uniting Bengaluru North University degree curricula with integrated competitive examination mentoring.
            </p>
            <div className="w-16 h-1 bg-[#FBBF24] mx-auto rounded-full" />
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. DEPARTMENTS GRID                                                   */}
      {/* ===================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {departments.map((dept) => (
            <article
              id={`dept-card-${dept.id}`}
              key={dept.id}
              className="academic-card overflow-hidden flex flex-col h-full group"
            >
              {/* Department Image Header */}
              <div className="relative h-52 w-full overflow-hidden shrink-0 bg-slate-200">
                <img
                  src={dept.image}
                  alt={dept.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/80 via-[#0B192C]/20 to-transparent" />
              </div>

              {/* Department Content */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow space-y-5">
                <div className="space-y-2.5 flex-grow">
                  <h2 className="text-xl font-extrabold text-[#1E3A8A] font-display leading-snug">
                    {dept.name}
                  </h2>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed text-left">
                    {dept.description}
                  </p>
                </div>

                {/* HOD / Chair Block */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#1E3A8A] text-[#FBBF24] flex items-center justify-center shrink-0">
                    <User size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-amber-700 font-bold tracking-wider uppercase leading-none">
                      HOD / Chair
                    </p>
                    <h3 className="text-sm font-bold text-[#1E3A8A] font-display mt-1 leading-snug">
                      {dept.hod}
                    </h3>
                  </div>
                </div>

                {/* Department Navigation Links */}
                <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to="/courses"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A] hover:text-amber-600 transition-colors"
                  >
                    <BookOpen size={14} />
                    <span>Explore Programmes</span>
                  </Link>
                  <Link
                    to="/admissions"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:text-[#1E3A8A] transition-colors"
                  >
                    <span>Admissions Enquiry</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ===================================================================== */}
        {/* 3. BOTTOM CTA BANNER                                                  */}
        {/* ===================================================================== */}
        <div className="bg-[#0B192C] text-white rounded-2xl p-7 sm:p-10 border border-amber-400/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-amber-300 text-[11px] font-bold uppercase tracking-wider">
              <GraduationCap size={15} />
              <span>Academic Year 2026–27</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-display">
              Explore Undergraduate Courses &amp; Integrated Coaching
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed text-left">
              Review degree combinations, fee structures, and competitive exam coaching streams offered across our departments.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link
              to="/courses"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs sm:text-sm transition-colors min-h-[44px]"
            >
              <span>Browse Courses</span>
            </Link>
            <Link
              to="/admissions"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B192C] font-extrabold text-xs sm:text-sm transition-colors min-h-[44px]"
            >
              <span>Apply Now</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
