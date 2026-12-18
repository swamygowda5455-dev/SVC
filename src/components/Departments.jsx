import React from "react";
import { Link } from "react-router-dom";
import { User, ArrowRight, GraduationCap, BookOpen } from "lucide-react";
import SEO from "./SEO.jsx";

export default function Departments({ departments = [] }) {
  return (
    <section id="departments" className="bg-[#F7F9FC] min-h-screen scroll-mt-10">
      <SEO
        title="Academic Departments & Faculty | Sri Vidya Chetana Degree College"
        description="Explore our academic departments: Commerce & Management, Science & Computing, Humanities & Social Sciences, and the Integrated Coaching Academy at Sri Vidya Chetana Degree College."
        canonical="https://srividyachetana.in/departments"
        breadcrumbs={[
          { name: "Home", url: "https://srividyachetana.in/" },
          { name: "Departments", url: "https://srividyachetana.in/departments" }
        ]}
      />

      {/* Hero Header */}
      <div className="bg-[#14213D] text-white border-b border-white/10 py-14 sm:py-20">
        <div className="container-site">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#13B8A6] text-xs font-mono font-medium uppercase tracking-wider bg-white/5 border border-white/15 px-3.5 py-1 rounded-full">
              Faculties &amp; Divisions
            </span>
            <h1 className="fluid-h1 text-white">Academic Departments</h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              Dedicated academic divisions uniting Bengaluru North University degree curricula with integrated competitive examination mentoring.
            </p>
          </div>
        </div>
      </div>

      {/* Departments Grid */}
      <div className="container-site py-12 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {departments.map((dept) => (
            <article
              id={`dept-card-${dept.id}`}
              key={dept.id}
              className="academic-card overflow-hidden flex flex-col h-full group"
            >
              {/* Department Image Header */}
              <div className="relative h-52 w-full overflow-hidden shrink-0 bg-[#F1F5F9]">
                <img
                  src={dept.image}
                  alt={dept.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Department Content */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow space-y-5">
                <div className="space-y-2.5 flex-grow">
                  <h2 className="text-xl font-bold text-[#14213D] font-display leading-snug">
                    {dept.name}
                  </h2>
                  <p className="text-[#475569] text-xs sm:text-sm leading-relaxed text-left">
                    {dept.description}
                  </p>
                </div>

                {/* HOD / Chair Block */}
                <div className="p-4 bg-[#F7F9FC] rounded-[12px] border border-[#E5EAF1] flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#3157D5] text-white flex items-center justify-center shrink-0">
                    <User size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-[#13B8A6] font-medium tracking-wider uppercase leading-none">
                      HOD / Chair
                    </p>
                    <h3 className="text-sm font-bold text-[#14213D] font-display mt-1.5 leading-snug">
                      {dept.hod}
                    </h3>
                  </div>
                </div>

                {/* Department Navigation Links */}
                <div className="pt-3 border-t border-[#E5EAF1] flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to="/courses"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3157D5] hover:text-[#2546B8] transition-colors"
                  >
                    <BookOpen size={14} />
                    <span>Explore Programmes</span>
                  </Link>
                  <Link
                    to="/admissions"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14213D] hover:text-[#3157D5] transition-colors"
                  >
                    <span>Admissions Enquiry</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="bg-[#14213D] text-white rounded-[22px] p-7 sm:p-10 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[#13B8A6] text-xs font-mono font-medium uppercase tracking-wider">
              <GraduationCap size={16} />
              <span>Academic Year 2026–27</span>
            </span>
            <h2 className="fluid-h3 text-white">
              Explore Undergraduate Courses &amp; Integrated Coaching
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed text-left">
              Review degree combinations, fee structures, and competitive exam coaching streams offered across our departments.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link
              to="/courses"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[10px] bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-xs sm:text-sm transition-colors min-h-[44px]"
            >
              <span>Browse Courses</span>
            </Link>
            <Link to="/admissions" className="btn-primary w-full sm:w-auto">
              <span>Apply Now</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
