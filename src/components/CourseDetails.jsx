import React, { useState, useEffect } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import {
  GraduationCap,
  CheckCircle,
  FileText,
  IndianRupee,
  HelpCircle,
  ArrowRight,
  Briefcase,
  BookOpenCheck,
  ChevronRight,
  ChevronDown,
  Check,
  Share2,
  Award,
  ArrowLeft,
  Info
} from "lucide-react";
import Admissions from "./Admissions.jsx";
import SEO from "./SEO.jsx";
import { generateCourseSchema, generateFAQSchema, SITE_DOMAIN } from "../seo/seoConfig.js";

export default function CourseDetails({ courses, branding, admissions }) {
  const { slug } = useParams();
  const location = useLocation();
  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const course = courses.find((c) => c.slug === slug || c.id === slug);

  useEffect(() => {
    setOpenFaqIndex(0);
    if (location.hash === "#apply-form-section") {
      const el = document.getElementById("apply-form-section");
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100);
      }
    }
  }, [slug, location.hash]);

  if (!course) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E3A8A] font-display">
          Course Not Found
        </h1>
        <p className="text-slate-600 text-sm text-center">
          The course program you are looking for does not exist or has been relocated.
        </p>
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 bg-[#1E3A8A] hover:bg-[#0B192C] text-[#FBBF24] px-6 py-3 rounded-xl font-bold text-xs shadow-sm transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Explore All Programs</span>
        </Link>
      </div>
    );
  }

  const relatedCourses = courses.filter((c) => c.slug !== course.slug).slice(0, 3);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const scrollToApply = () => {
    const el = document.getElementById("apply-form-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const courseSchema = generateCourseSchema(course);
  const faqSchema =
    course.faqs && course.faqs.length > 0 ? generateFAQSchema(course.faqs) : null;
  const customSchemas = [courseSchema, faqSchema].filter(Boolean);

  const atAGlanceRows = course.atAGlance
    ? [
        { label: "Programme", value: course.atAGlance.programme },
        { label: "Subject Combination", value: course.atAGlance.subjectCombination },
        { label: "Specializations", value: course.atAGlance.specializations },
        { label: "Intake Capacity", value: course.atAGlance.intake },
        { label: "Duration", value: course.atAGlance.duration },
        { label: "Affiliation", value: course.atAGlance.affiliation },
        { label: "College Code", value: course.atAGlance.collegeCode },
        { label: "Mode of Study", value: course.atAGlance.modeOfStudy },
        { label: "Medium of Instruction", value: course.atAGlance.mediumOfInstruction }
      ].filter((row) => Boolean(row.value))
    : [];

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-12">
      <SEO
        title={`${course.name} | Sri Vidya Chetana Degree College`}
        description={course.description || course.aboutText}
        canonical={`${SITE_DOMAIN}/courses/${course.slug || course.id}`}
        ogImage={course.image}
        ogType="article"
        breadcrumbs={[
          { name: "Home", url: `${SITE_DOMAIN}/` },
          { name: "Courses", url: `${SITE_DOMAIN}/courses` },
          { name: course.name, url: `${SITE_DOMAIN}/courses/${course.slug || course.id}` }
        ]}
        customSchemas={customSchemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Top Breadcrumb & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 font-semibold">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5">
            <Link to="/" className="hover:text-[#1E3A8A] transition-colors">
              Home
            </Link>
            <ChevronRight size={14} className="text-slate-400" />
            <Link to="/courses" className="hover:text-[#1E3A8A] transition-colors">
              Courses
            </Link>
            <ChevronRight size={14} className="text-slate-400" />
            <span className="text-[#1E3A8A] font-bold">{course.name}</span>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 hover:text-[#1E3A8A] px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors shadow-xs"
            >
              <ArrowLeft size={14} />
              <span>All Courses</span>
            </Link>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 hover:text-[#1E3A8A] px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors shadow-xs cursor-pointer"
            >
              <Share2 size={14} className="text-[#F59E0B]" />
              <span>{copiedLink ? "Link Copied!" : "Share"}</span>
            </button>
          </div>
        </div>

        {/* =================================================================== */}
        {/* COURSE HERO BANNER                                                  */}
        {/* =================================================================== */}
        <div className="relative rounded-2xl overflow-hidden bg-[#0B192C] text-white shadow-lg border border-amber-400/20">
          <img
            src={course.image}
            alt={course.name}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C] via-[#1E3A8A]/90 to-[#0B192C]/80" />

          <div className="relative p-6 sm:p-10 lg:p-12 z-10 max-w-4xl space-y-5">
            <span className="bg-amber-400/15 text-[#FBBF24] border border-amber-400/30 text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
              <GraduationCap size={14} />
              <span>{course.category}</span>
            </span>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-display leading-tight text-white">
              {course.name}
            </h1>

            <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-normal text-left max-w-3xl">
              {course.description}
            </p>

            {/* Quick Highlights Bar */}
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-white/10 p-3.5 rounded-xl border border-white/15">
                <span className="text-[#FBBF24] text-[10px] font-bold uppercase tracking-wider block">
                  Duration
                </span>
                <span className="font-bold text-white mt-1 block">{course.duration}</span>
              </div>
              <div className="bg-white/10 p-3.5 rounded-xl border border-white/15">
                <span className="text-[#FBBF24] text-[10px] font-bold uppercase tracking-wider block">
                  Intake
                </span>
                <span className="font-bold text-white mt-1 block">
                  {course.atAGlance?.intake || "100 Seats"}
                </span>
              </div>
              <div className="bg-white/10 p-3.5 rounded-xl border border-white/15">
                <span className="text-[#FBBF24] text-[10px] font-bold uppercase tracking-wider block">
                  Affiliation
                </span>
                <span className="font-bold text-white mt-1 block">
                  {course.atAGlance?.affiliation || "Bengaluru North University"}
                </span>
              </div>
              <div className="bg-white/10 p-3.5 rounded-xl border border-white/15">
                <span className="text-[#FBBF24] text-[10px] font-bold uppercase tracking-wider block">
                  Coaching
                </span>
                <span className="font-bold text-white mt-1 block">TRISHUL Model</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToApply}
                className="bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B192C] font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-sm transition-colors cursor-pointer inline-flex items-center gap-2 min-h-[44px]"
              >
                <span>Apply for Admissions</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* =================================================================== */}
        {/* 2-COLUMN CONTENT GRID                                               */}
        {/* =================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Body (8/12) */}
          <div className="lg:col-span-8 space-y-8">
            {/* 1. About the Course */}
            <section className="academic-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-extrabold font-display text-[#1E3A8A] flex items-center gap-2.5 border-b border-slate-100 pb-3">
                <BookOpenCheck className="text-[#F59E0B] shrink-0" size={20} />
                <span>About the Course</span>
              </h2>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed text-left">
                {course.aboutText || course.description}
              </p>
            </section>

            {/* 2. Programme At a Glance */}
            {atAGlanceRows.length > 0 && (
              <section className="academic-card p-6 sm:p-8 space-y-4">
                <h2 className="text-xl font-extrabold font-display text-[#1E3A8A] flex items-center gap-2.5 border-b border-slate-100 pb-3">
                  <Info className="text-[#F59E0B] shrink-0" size={20} />
                  <span>Programme At a Glance</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {atAGlanceRows.map((row) => (
                    <div
                      key={row.label}
                      className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 space-y-1"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {row.label}
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-slate-800 leading-snug text-left">
                        {row.value}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 3. Why Choose...? */}
            {course.whyChoose && course.whyChoose.length > 0 && (
              <section className="academic-card p-6 sm:p-8 space-y-4">
                <h2 className="text-xl font-extrabold font-display text-[#1E3A8A] flex items-center gap-2.5 border-b border-slate-100 pb-3">
                  <GraduationCap className="text-[#F59E0B] shrink-0" size={20} />
                  <span>Why Choose {course.name} at Sri Vidya Chetana Degree College?</span>
                </h2>
                <ul className="space-y-3">
                  {course.whyChoose.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 font-medium"
                    >
                      <CheckCircle size={17} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed text-left">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 4. Key Benefits */}
            {course.keyBenefits && course.keyBenefits.length > 0 && (
              <section className="academic-card p-6 sm:p-8 space-y-4">
                <h2 className="text-xl font-extrabold font-display text-[#1E3A8A] flex items-center gap-2.5 border-b border-slate-100 pb-3">
                  <CheckCircle className="text-[#F59E0B] shrink-0" size={20} />
                  <span>Key Benefits</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {course.keyBenefits.map((benefit, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 text-xs sm:text-sm text-slate-700"
                    >
                      <Check size={15} className="text-[#1E3A8A] shrink-0 mt-0.5" />
                      <span className="leading-relaxed text-left">{benefit}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 5. TRISHUL Learning Model */}
            {course.trishulModel && (
              <section className="academic-card p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="text-xl font-extrabold font-display text-[#1E3A8A] flex items-center gap-2.5">
                    <Award className="text-[#F59E0B] shrink-0" size={20} />
                    <span>
                      TRISHUL Learning Model – Degree + Competitive Examination Preparation + Industry Skills
                    </span>
                  </h2>
                  <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed text-left">
                    At Sri Vidya Chetana Degree College, every student benefits from our TRISHUL Learning Model, which integrates Academic Excellence, Competitive Examination Preparation, and Industry &amp; Employability Skills.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                    <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#1E3A8A] border-b border-slate-200 pb-2">
                      Academic Excellence
                    </h3>
                    <ul className="space-y-2 text-xs text-slate-600">
                      {course.trishulModel.academic.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check size={13} className="text-[#F59E0B] mt-0.5 shrink-0" />
                          <span className="text-left leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                    <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#1E3A8A] border-b border-slate-200 pb-2">
                      Competitive Examination Prep
                    </h3>
                    <ul className="space-y-2 text-xs text-slate-600">
                      {course.trishulModel.competitive.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check size={13} className="text-[#F59E0B] mt-0.5 shrink-0" />
                          <span className="text-left leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                    <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#1E3A8A] border-b border-slate-200 pb-2">
                      Industry &amp; Employability Skills
                    </h3>
                    <ul className="space-y-2 text-xs text-slate-600">
                      {course.trishulModel.skills.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check size={13} className="text-[#F59E0B] mt-0.5 shrink-0" />
                          <span className="text-left leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            )}

            {/* 6. Career Opportunities */}
            {course.careerOpportunities && (
              <section className="academic-card p-6 sm:p-8 space-y-4">
                <h2 className="text-xl font-extrabold font-display text-[#1E3A8A] flex items-center gap-2.5 border-b border-slate-100 pb-3">
                  <Briefcase className="text-[#F59E0B] shrink-0" size={20} />
                  <span>Career Opportunities</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.entries(course.careerOpportunities).map(([cat, roles]) => (
                    <div key={cat} className="space-y-2.5">
                      <h3 className="text-xs font-extrabold text-[#1E3A8A] uppercase tracking-wider">
                        {cat}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {roles.map((role, rIdx) => (
                          <span
                            key={rIdx}
                            className="bg-amber-50 text-[#1E3A8A] text-xs font-semibold px-3 py-1 rounded-lg border border-amber-200/70"
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 7. Fee Structure */}
            {course.feeStructure && course.feeStructure.length > 0 && (
              <section className="academic-card p-6 sm:p-8 space-y-4">
                <h2 className="text-xl font-extrabold font-display text-[#1E3A8A] flex items-center gap-2.5 border-b border-slate-100 pb-3">
                  <IndianRupee className="text-[#F59E0B] shrink-0" size={20} />
                  <span>Fee Structure</span>
                </h2>
                <div className="responsive-table-container rounded-xl border border-slate-200">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-4 py-3 font-bold text-slate-500 uppercase tracking-wider text-[11px]">
                          Academic Year
                        </th>
                        <th className="px-4 py-3 font-bold text-slate-500 uppercase tracking-wider text-[11px]">
                          Tuition Fee
                        </th>
                        <th className="px-4 py-3 font-bold text-slate-500 uppercase tracking-wider text-[11px]">
                          Coaching Fee
                        </th>
                        <th className="px-4 py-3 font-bold text-slate-500 uppercase tracking-wider text-[11px]">
                          Total Fee
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {course.feeStructure.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/70">
                          <td className="px-4 py-3 font-semibold text-slate-800 whitespace-nowrap">
                            {row.year}
                          </td>
                          <td className="px-4 py-3 text-slate-700 font-mono whitespace-nowrap">
                            {row.tuitionFee}
                          </td>
                          <td className="px-4 py-3 text-slate-700 font-mono whitespace-nowrap">
                            {row.coachingFee}
                          </td>
                          <td className="px-4 py-3 font-extrabold text-[#1E3A8A] font-mono whitespace-nowrap">
                            {row.totalFee}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* 8. Required Documents */}
            {course.requiredDocuments && course.requiredDocuments.length > 0 && (
              <section className="academic-card p-6 sm:p-8 space-y-4">
                <h2 className="text-xl font-extrabold font-display text-[#1E3A8A] flex items-center gap-2.5 border-b border-slate-100 pb-3">
                  <FileText className="text-[#F59E0B] shrink-0" size={20} />
                  <span>Required Documents for Admission</span>
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {course.requiredDocuments.map((doc, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckCircle size={16} className="text-[#1E3A8A] shrink-0 mt-0.5" />
                      <span className="leading-snug text-left">{doc}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 9. FAQs */}
            {course.faqs && course.faqs.length > 0 && (
              <section className="academic-card p-6 sm:p-8 space-y-4">
                <h2 className="text-xl font-extrabold font-display text-[#1E3A8A] flex items-center gap-2.5 border-b border-slate-100 pb-3">
                  <HelpCircle className="text-[#F59E0B] shrink-0" size={20} />
                  <span>Frequently Asked Questions</span>
                </h2>
                <div className="space-y-2.5">
                  {course.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 bg-slate-50/60 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 font-bold text-xs sm:text-sm text-[#1E3A8A] hover:bg-slate-100/70 transition-colors cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            size={16}
                            className={`shrink-0 transition-transform duration-150 ${
                              isOpen ? "rotate-180 text-[#F59E0B]" : "text-slate-400"
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 bg-white text-left">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* 10. Closing Statement */}
            {course.closingStatement && (
              <div className="bg-[#0B192C] text-[#FBBF24] p-6 sm:p-8 rounded-2xl border border-amber-400/25 font-bold text-sm sm:text-base leading-relaxed text-center">
                {course.closingStatement}
              </div>
            )}

            {/* 11. Embedded Application Form Section */}
            <div id="apply-form-section" className="scroll-mt-24">
              <Admissions
                admissions={admissions}
                branding={branding}
                courses={courses}
                defaultCourse={course.name}
                formId={`Course_Details_${course.slug || course.id}`}
              />
            </div>
          </div>

          {/* Right Sidebar (4/12) - Sticky on Desktop */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 lg:self-start z-30">
            {/* Course Summary Card */}
            <div className="academic-card p-6 space-y-4">
              <h3 className="text-sm font-extrabold text-[#1E3A8A] uppercase tracking-wider border-b border-slate-100 pb-3 font-display">
                Course Summary
              </h3>

              <div className="space-y-3 text-xs text-slate-600 font-medium">
                <div className="flex justify-between gap-3 border-b border-slate-100 pb-2.5">
                  <span className="text-slate-400 shrink-0">Duration:</span>
                  <span className="font-bold text-slate-800 text-right">{course.duration}</span>
                </div>
                <div className="flex justify-between gap-3 border-b border-slate-100 pb-2.5">
                  <span className="text-slate-400 shrink-0">Eligibility:</span>
                  <span className="font-bold text-slate-800 text-right">{course.eligibility}</span>
                </div>
                <div className="flex justify-between gap-3 border-b border-slate-100 pb-2.5">
                  <span className="text-slate-400 shrink-0">Intake:</span>
                  <span className="font-bold text-slate-800 text-right">
                    {course.atAGlance?.intake || "100 Seats"}
                  </span>
                </div>
                {course.atAGlance?.mediumOfInstruction && (
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2.5">
                    <span className="text-slate-400 shrink-0">Medium:</span>
                    <span className="font-bold text-slate-800 text-right">
                      {course.atAGlance.mediumOfInstruction}
                    </span>
                  </div>
                )}
                <div className="flex justify-between gap-3 pb-1">
                  <span className="text-slate-400 shrink-0">Affiliation:</span>
                  <span className="font-bold text-[#1E3A8A] text-right">
                    {course.atAGlance?.affiliation || "Bengaluru North University"}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={scrollToApply}
                className="w-full bg-[#1E3A8A] hover:bg-[#0B192C] text-[#FBBF24] font-bold text-xs py-3.5 rounded-xl transition-colors cursor-pointer text-center min-h-[44px]"
              >
                Apply for {course.name.split(" ")[0]}
              </button>

              <Link
                to="/courses"
                className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#1E3A8A] py-2 transition-colors"
              >
                <ArrowLeft size={14} />
                <span>Back to All Courses</span>
              </Link>
            </div>

            {/* Recommended Programs */}
            <div className="academic-card p-6 space-y-4">
              <h3 className="text-sm font-extrabold text-[#1E3A8A] uppercase tracking-wider border-b border-slate-100 pb-3 font-display">
                Recommended Programs
              </h3>

              <div className="space-y-2.5">
                {relatedCourses.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/courses/${rel.slug || rel.id}`}
                    className="block p-3.5 rounded-xl bg-slate-50 hover:bg-amber-50/60 border border-slate-200/80 hover:border-amber-300 transition-colors group"
                  >
                    <h4 className="text-xs font-bold text-slate-800 group-hover:text-[#1E3A8A]">
                      {rel.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 text-left">{rel.duration}</p>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
