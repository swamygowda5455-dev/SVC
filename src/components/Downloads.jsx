import React from "react";
import { Link } from "react-router-dom";
import { Download, ArrowRight, FileText } from "lucide-react";
import SEO from "./SEO.jsx";

export default function Downloads() {
  return (
    <div className="bg-[#F7F9FC] min-h-screen">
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
      <section className="bg-[#14213D] text-white border-b border-white/10 py-14 sm:py-20">
        <div className="container-site">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#13B8A6] text-xs font-mono font-medium uppercase tracking-wider bg-white/5 border border-white/15 px-3.5 py-1 rounded-full">
              Student Resources
            </span>
            <h1 className="fluid-h1 text-white">Downloads</h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              Official college forms, academic circulars, and student resource documents.
            </p>
          </div>
        </div>
      </section>

      {/* Polished Empty State */}
      <div className="container-narrow py-16 sm:py-24">
        <div className="academic-card p-8 sm:p-12 text-center space-y-5">
          <div className="w-14 h-14 rounded-[14px] bg-[#F7F9FC] text-[#3157D5] border border-[#E5EAF1] flex items-center justify-center mx-auto">
            <Download size={24} />
          </div>

          <div className="space-y-2">
            <h2 className="fluid-h3 text-[#14213D]">
              No Downloadable Documents Available
            </h2>
            <p className="text-[#475569] text-xs sm:text-sm leading-relaxed text-center max-w-md mx-auto">
              No downloadable documents available at the moment. For course information or admission enquiries, please explore our programmes or contact the Admissions Office.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/courses" className="btn-secondary w-full sm:w-auto text-xs">
              <FileText size={15} />
              <span>Explore Courses</span>
            </Link>
            <Link to="/contact" className="btn-primary w-full sm:w-auto text-xs">
              <span>Contact Admissions Office</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
