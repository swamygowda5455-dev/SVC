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
    <section id="courses" className="bg-[#F7F9FC] min-h-screen scroll-mt-10">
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
      <div className="bg-[#14213D] text-white border-b border-white/10 py-14 sm:py-20">
        <div className="container-site">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#13B8A6] text-xs font-mono font-medium uppercase tracking-wider bg-white/5 border border-white/15 px-3.5 py-1 rounded-full">
              Academic Offerings
            </span>
            <h1 className="fluid-h1 text-white">Our Integrated Programs</h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              Affiliated to Bengaluru North University, combining undergraduate degree education with structured competitive exam preparation and career skills.
            </p>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. FILTER BAR & COURSE CATALOG GRID                                   */}
      {/* ===================================================================== */}
      <div className="container-site py-10 sm:py-14 space-y-10">
        {/* Category Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5EAF1] pb-6">
          <p className="text-xs sm:text-sm font-medium text-[#475569]">
            Showing <span className="font-bold text-[#14213D]">{filteredCourses.length}</span>{" "}
            {filteredCourses.length === 1 ? "programme" : "programmes"}
          </p>

          <div className="flex overflow-x-auto scrollbar-none items-center gap-1.5 bg-[#FFFFFF] p-1.5 rounded-[12px] border border-[#E5EAF1] max-w-full shrink-0">
            {tabs.map((tab) => (
              <button
                type="button"
                id={`tab-${tab.toLowerCase().replace(/\s+/g, "-")}`}
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-[8px] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[38px] ${
                  activeTab === tab
                    ? "bg-[#3157D5] text-white"
                    : "text-[#475569] hover:text-[#14213D] hover:bg-[#F7F9FC]"
                }`}
              >
                {tab === "All" ? "All Courses" : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredCourses.map((course) => (
            <article
              id={`course-card-${course.id}`}
              key={course.id}
              className="academic-card overflow-hidden flex flex-col h-full group"
            >
              {/* Course Thumbnail */}
              <Link
                to={`/courses/${course.slug || course.id}`}
                className="relative h-48 w-full overflow-hidden shrink-0 block bg-[#F1F5F9]"
              >
                <img
                  src={course.image}
                  alt={course.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3.5 left-3.5 bg-[#14213D]/90 text-white text-[11px] font-mono font-medium px-3 py-1 rounded-[8px] border border-white/15">
                  {course.category}
                </span>
              </Link>

              {/* Card Content */}
              <div className="p-6 flex flex-col flex-grow">
                <Link to={`/courses/${course.slug || course.id}`}>
                  <h2 className="text-lg font-bold text-[#14213D] group-hover:text-[#3157D5] transition-colors mb-2.5 leading-snug font-display">
                    {course.name}
                  </h2>
                </Link>

                <p className="text-[#475569] text-xs sm:text-sm leading-relaxed mb-5 flex-grow text-left">
                  {course.description}
                </p>

                {/* Duration & Eligibility */}
                <div className="space-y-2.5 pt-4 border-t border-[#E5EAF1] text-[#475569] text-xs font-medium">
                  <div className="flex items-center gap-2">
                    <Calendar size={15} className="text-[#13B8A6] shrink-0" />
                    <span className="font-semibold text-[#202B3C]">{course.duration}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Award size={15} className="text-[#3157D5] mt-0.5 shrink-0" />
                    <span className="leading-snug text-[#475569] text-left">{course.eligibility}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 pt-4 border-t border-[#E5EAF1] flex gap-2.5">
                  <Link
                    id={`learn-more-${course.id}`}
                    to={`/courses/${course.slug || course.id}`}
                    className="btn-secondary flex-1 text-xs py-2.5 px-3"
                  >
                    View Details
                  </Link>
                  <Link
                    id={`apply-course-${course.id}`}
                    to={`/courses/${course.slug || course.id}#apply-form-section`}
                    className="btn-primary flex-1 text-xs py-2.5 px-3"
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
        <div className="bg-[#14213D] text-white rounded-[22px] p-7 sm:p-10 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[#13B8A6] text-xs font-mono font-medium uppercase tracking-wider">
              <GraduationCap size={16} />
              <span>Admissions Open for Academic Year 2026–27</span>
            </span>
            <h2 className="fluid-h3 text-white">
              Need Guidance Choosing the Right Integrated Programme?
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed text-left">
              Connect with our Admissions Office for personalized counselling on degree streams and competitive coaching batches.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link
              to="/competitive-exams"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[10px] bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-xs sm:text-sm transition-colors min-h-[44px]"
            >
              <span>Competitive Exams</span>
            </Link>
            <Link to="/admissions" className="btn-primary w-full sm:w-auto">
              <span>Apply for Admissions</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
