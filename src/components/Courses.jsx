import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, Award, ArrowRight, GraduationCap } from "lucide-react";
import SEO from "./SEO.jsx";

export default function Courses({ courses }) {
  const [activeTab, setActiveTab] = useState("All");

  const tabs = ["All", "Degree Programs", "Competitive Academy"];

  const filteredCourses =
    activeTab === "All"
      ? courses
      : courses.filter((c) => c.category === activeTab);

  return (
    <section id="courses" className="bg-slate-50 min-h-screen scroll-mt-10">
      <SEO
        title="Undergraduate Degree Courses & Programs | Sri Vidya Chetana Degree College"
        description="Explore undergraduate programs at Sri Vidya Chetana Degree College: B.A., B.Com., B.Sc. PMCs, BBA, BCA, Abyasa NCERT, and Gurukul Sankalpa integrated with competitive exam coaching."
        canonical="https://srividyachetana.in/courses"
        breadcrumbs={[
          { name: "Home", url: "https://srividyachetana.in/" },
          { name: "Courses", url: "https://srividyachetana.in/courses" }
        ]}
      />

      {/* ===================================================================== */}
      {/* 1. COURSES HERO HEADER                                                */}
      {/* ===================================================================== */}
      <div className="bg-[#0B192C] text-white border-b border-amber-400/20 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#FBBF24] text-[11px] font-extrabold tracking-[0.2em] uppercase bg-amber-400/10 border border-amber-400/30 px-4 py-1.5 rounded-full">
              ACADEMIC OFFERINGS
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
              Our Integrated Programs
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              Affiliated to Bengaluru North University, combining undergraduate degree education with structured competitive exam preparation and career skills.
            </p>
            <div className="w-16 h-1 bg-[#FBBF24] mx-auto rounded-full" />
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. FILTER BAR & COURSE CATALOG GRID                                   */}
      {/* ===================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Category Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <p className="text-xs sm:text-sm font-semibold text-slate-600">
            Showing <span className="font-extrabold text-[#1E3A8A]">{filteredCourses.length}</span>{" "}
            {filteredCourses.length === 1 ? "programme" : "programmes"}
          </p>

          <div className="flex overflow-x-auto scrollbar-none items-center gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 shadow-xs max-w-full shrink-0">
            {tabs.map((tab) => (
              <button
                type="button"
                id={`tab-${tab.toLowerCase().replace(/\s+/g, "-")}`}
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[38px] ${
                  activeTab === tab
                    ? "bg-[#1E3A8A] text-[#FBBF24] shadow-xs"
                    : "text-slate-600 hover:text-[#1E3A8A] hover:bg-slate-50"
                }`}
              >
                {tab === "All" ? "ALL COURSES" : tab.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredCourses.map((course) => (
            <article
              id={`course-card-${course.id}`}
              key={course.id}
              className="academic-card overflow-hidden flex flex-col h-full group"
            >
              {/* Course Thumbnail */}
              <Link
                to={`/courses/${course.slug || course.id}`}
                className="relative h-48 w-full overflow-hidden shrink-0 block bg-slate-200"
              >
                <img
                  src={course.image}
                  alt={course.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3.5 left-3.5 bg-[#0B192C]/90 text-[#FBBF24] text-[10px] font-extrabold tracking-wider uppercase px-3 py-1 rounded-lg border border-amber-400/30">
                  {course.category}
                </span>
              </Link>

              {/* Card Content */}
              <div className="p-6 flex flex-col flex-grow">
                <Link to={`/courses/${course.slug || course.id}`}>
                  <h2 className="text-lg font-extrabold text-[#1E3A8A] group-hover:text-amber-600 transition-colors mb-2.5 leading-snug font-display">
                    {course.name}
                  </h2>
                </Link>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5 flex-grow text-left">
                  {course.description}
                </p>

                {/* Duration & Eligibility */}
                <div className="space-y-2.5 pt-4 border-t border-slate-100 text-slate-600 text-xs font-medium">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-[#F59E0B] shrink-0" />
                    <span className="font-semibold text-slate-700">{course.duration}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Award size={14} className="text-[#1E3A8A] mt-0.5 shrink-0" />
                    <span className="leading-snug text-slate-600 text-left">{course.eligibility}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex gap-2.5">
                  <Link
                    id={`learn-more-${course.id}`}
                    to={`/courses/${course.slug || course.id}`}
                    className="flex-1 inline-flex items-center justify-center bg-slate-50 hover:bg-slate-100 text-[#1E3A8A] font-bold text-xs py-2.5 px-3 rounded-xl border border-slate-200 transition-colors font-display min-h-[42px]"
                  >
                    View Details
                  </Link>
                  <Link
                    id={`apply-course-${course.id}`}
                    to={`/courses/${course.slug || course.id}#apply-form-section`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#1E3A8A] hover:bg-[#0B192C] text-[#FBBF24] font-bold text-xs py-2.5 px-3 rounded-xl transition-colors font-display min-h-[42px]"
                  >
                    <span>Apply</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ===================================================================== */}
        {/* 3. ADMISSIONS CTA                                                     */}
        {/* ===================================================================== */}
        <div className="bg-[#0B192C] text-white rounded-2xl p-7 sm:p-10 border border-amber-400/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-amber-300 text-[11px] font-bold uppercase tracking-wider">
              <GraduationCap size={15} />
              <span>Admissions Open for Academic Year 2026–27</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-display">
              Need Guidance Choosing the Right Integrated Programme?
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed text-left">
              Connect with our Admissions Office for personalized counselling on degree streams and competitive coaching batches.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link
              to="/competitive-exams"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs sm:text-sm transition-colors min-h-[44px]"
            >
              <span>Competitive Exams</span>
            </Link>
            <Link
              to="/admissions"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B192C] font-extrabold text-xs sm:text-sm transition-colors min-h-[44px]"
            >
              <span>Apply for Admissions</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
