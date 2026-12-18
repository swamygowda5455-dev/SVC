import React from "react";
import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import { ArrowRight, GraduationCap } from "lucide-react";
import SEO from "./SEO.jsx";

export default function WhyChoose({ whyChoose = [] }) {
  const resolveIcon = (iconName) => {
    switch (iconName) {
      case "Users":
        return <Icons.Users size={22} />;
      case "Cpu":
        return <Icons.Cpu size={22} />;
      case "BookOpen":
        return <Icons.BookOpen size={22} />;
      case "TrendingUp":
        return <Icons.TrendingUp size={22} />;
      case "Award":
        return <Icons.Award size={22} />;
      case "DollarSign":
        return <Icons.DollarSign size={22} />;
      case "Briefcase":
        return <Icons.Briefcase size={22} />;
      case "Tv":
        return <Icons.Tv size={22} />;
      default:
        return <Icons.HelpCircle size={22} />;
    }
  };

  return (
    <section id="why-choose" className="bg-slate-50 min-h-screen scroll-mt-10">
      <SEO
        title="Why Choose Sri Vidya Chetana Degree College | Unique Features & Trishul Model"
        description="Discover why Sri Vidya Chetana Degree College is Karnataka's premier institution: Veteran administrator mentors, CBT mock exam lab, competitive library, and Trishul Learning Model."
        canonical="https://srividyachetana.in/why-us"
        breadcrumbs={[
          { name: "Home", url: "https://srividyachetana.in/" },
          { name: "Why Choose Us", url: "https://srividyachetana.in/why-us" }
        ]}
      />

      {/* Hero Header */}
      <div className="bg-[#0B192C] text-white border-b border-amber-400/20 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#FBBF24] text-[11px] font-extrabold tracking-[0.2em] uppercase bg-amber-400/10 border border-amber-400/30 px-4 py-1.5 rounded-full">
              THE SVC EDGE
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
              Why Choose Our College?
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              We provide a world-class infrastructure combined with elite academic pedagogy designed to make you industry-ready.
            </p>
            <div className="w-16 h-1 bg-[#FBBF24] mx-auto rounded-full" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {/* Features Grid */}
        {whyChoose.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((item, index) => (
              <article
                id={`why-card-${index}`}
                key={index}
                className="academic-card p-6 flex flex-col items-start space-y-3.5 group"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200 text-[#1E3A8A] flex items-center justify-center transition-colors duration-200 group-hover:bg-[#1E3A8A] group-hover:text-[#FBBF24] group-hover:border-[#1E3A8A]">
                  {resolveIcon(item.icon)}
                </div>

                <h2 className="text-base sm:text-lg font-extrabold font-display text-[#1E3A8A] leading-snug">
                  {item.title}
                </h2>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed text-left">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="academic-card p-10 text-center text-slate-600 text-sm">
            Institutional highlights are currently being updated.
          </div>
        )}

        {/* Admissions CTA */}
        <div className="bg-[#0B192C] text-white rounded-2xl p-7 sm:p-10 border border-amber-400/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-amber-300 text-[11px] font-bold uppercase tracking-wider">
              <GraduationCap size={15} />
              <span>Admissions Open for Academic Year 2026–27</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-display">
              Experience the TRISHUL Learning Model
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed text-left">
              Explore our Bengaluru North University degree programmes or submit an admission enquiry online.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link
              to="/courses"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs sm:text-sm transition-colors min-h-[44px]"
            >
              <span>Explore Courses</span>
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
