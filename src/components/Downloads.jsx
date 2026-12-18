import React from "react";
import { Link } from "react-router-dom";
import { Download, ArrowRight, FileText } from "lucide-react";
import SEO from "./SEO.jsx";

export default function Downloads() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <SEO
        title="Downloads & Student Resources | Sri Vidya Chetana Degree College"
        description="Access official forms, brochures, syllabi, and student resources for Sri Vidya Chetana Degree College, Chintamani."
        canonical="https://srividyachetana.in/downloads"
        breadcrumbs={[
          { name: "Home", url: "https://srividyachetana.in/" },
          { name: "Downloads", url: "https://srividyachetana.in/downloads" }
        ]}
      />

      {/* Hero Header */}
      <section className="bg-[#0B192C] text-white border-b border-amber-400/20 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#FBBF24] text-[11px] font-extrabold tracking-[0.2em] uppercase bg-amber-400/10 border border-amber-400/30 px-4 py-1.5 rounded-full">
              STUDENT RESOURCES
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
              Downloads
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              Official college forms, academic circulars, and student resource documents.
            </p>
            <div className="w-16 h-1 bg-[#FBBF24] mx-auto rounded-full" />
          </div>
        </div>
      </section>

      {/* Polished Empty State */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="academic-card p-8 sm:p-12 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-[#1E3A8A] border border-amber-200 flex items-center justify-center mx-auto">
            <Download size={26} />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E3A8A] font-display">
              No Downloadable Documents Available
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed text-center max-w-md mx-auto">
              No downloadable documents available at the moment. For course information or admission enquiries, please explore our programmes or contact the Admissions Office.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/courses"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#1E3A8A] font-bold text-xs transition-colors min-h-[44px]"
            >
              <FileText size={15} />
              <span>Explore Courses</span>
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1E3A8A] hover:bg-[#0B192C] text-[#FBBF24] font-bold text-xs transition-colors min-h-[44px]"
            >
              <span>Contact Admissions Office</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
