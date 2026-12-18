import React from "react";
import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import { ArrowRight, GraduationCap } from "lucide-react";
import SEO from "./SEO.jsx";

export default function WhyChoose({ whyChoose = [] }) {
  const resolveIcon = (iconName) => {
    switch (iconName) {
      case "Users":
        return <Icons.Users size={20} />;
      case "Cpu":
        return <Icons.Cpu size={20} />;
      case "BookOpen":
        return <Icons.BookOpen size={20} />;
      case "TrendingUp":
        return <Icons.TrendingUp size={20} />;
      case "Award":
        return <Icons.Award size={20} />;
      case "DollarSign":
        return <Icons.DollarSign size={20} />;
      case "Briefcase":
        return <Icons.Briefcase size={20} />;
      case "Tv":
        return <Icons.Tv size={20} />;
      default:
        return <Icons.HelpCircle size={20} />;
    }
  };

  return (
    <section id="why-choose" className="bg-[#F7F9FC] min-h-screen scroll-mt-10">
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
      <div className="bg-[#14213D] text-white border-b border-white/10 py-14 sm:py-20">
        <div className="container-site">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#13B8A6] text-xs font-mono font-medium uppercase tracking-wider bg-white/5 border border-white/15 px-3.5 py-1 rounded-full">
              The SVC Edge
            </span>
            <h1 className="fluid-h1 text-white">Why Choose Our College?</h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              We provide a world-class infrastructure combined with elite academic pedagogy designed to make you industry-ready.
            </p>
          </div>
        </div>
      </div>

      <div className="container-site py-12 sm:py-16 space-y-12">
        {/* Features Grid */}
        {whyChoose.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((item, index) => (
              <article
                id={`why-card-${index}`}
                key={index}
                className="academic-card p-6 flex flex-col items-start space-y-3.5 group"
              >
                <div className="w-11 h-11 rounded-[10px] bg-[#F7F9FC] border border-[#E5EAF1] text-[#3157D5] flex items-center justify-center transition-colors duration-200 group-hover:bg-[#3157D5] group-hover:text-white group-hover:border-[#3157D5]">
                  {resolveIcon(item.icon)}
                </div>

                <h2 className="text-base sm:text-lg font-bold font-display text-[#14213D] leading-snug">
                  {item.title}
                </h2>

                <p className="text-[#475569] text-xs sm:text-sm leading-relaxed text-left">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="academic-card p-10 text-center text-[#475569] text-sm">
            Institutional highlights are currently being updated.
          </div>
        )}

        {/* TRISHUL Model Summary + Admissions CTA */}
        <div className="bg-[#14213D] text-white rounded-[22px] p-7 sm:p-10 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[#13B8A6] text-xs font-mono font-medium uppercase tracking-wider">
              <GraduationCap size={16} />
              <span>TRISHUL Learning Model</span>
            </span>
            <h2 className="fluid-h3 text-white">
              University Degree + Competitive Exam Preparation + Industry &amp; Employment Skills
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed text-left">
              Explore our Bengaluru North University degree programmes or submit an admission enquiry online.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link
              to="/courses"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[10px] bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-xs sm:text-sm transition-colors min-h-[44px]"
            >
              <span>Explore Courses</span>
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
