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
      <div className="container-narrow py-24 text-center space-y-4">
        <h1 className="fluid-h2 text-[#14213D]">Course Not Found</h1>
        <p className="text-[#475569] text-sm text-center">
          The course program you are looking for does not exist or has been relocated.
        </p>
        <Link to="/courses" className="btn-primary">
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
    <div className="bg-[#F7F9FC] min-h-screen py-8 sm:py-12">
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

      <div className="container-site space-y-8 sm:space-y-10">
        {/* Top Breadcrumb & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#68758A] font-medium">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5">
            <Link to="/" className="hover:text-[#3157D5] transition-colors">
              Home
            </Link>
            <ChevronRight size={14} className="text-[#CBD5E1]" />
            <Link to="/courses" className="hover:text-[#3157D5] transition-colors">
              Courses
            </Link>
            <ChevronRight size={14} className="text-[#CBD5E1]" />
            <span className="text-[#14213D] font-semibold">{course.name}</span>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 bg-[#FFFFFF] border border-[#E5EAF1] text-[#202B3C] hover:text-[#3157D5] px-3.5 py-2 rounded-[10px] text-xs font-semibold transition-colors"
            >
              <ArrowLeft size={14} />
              <span>All Courses</span>
            </Link>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 bg-[#FFFFFF] border border-[#E5EAF1] text-[#202B3C] hover:text-[#3157D5] px-3.5 py-2 rounded-[10px] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Share2 size={14} className="text-[#3157D5]" />
              <span>{copiedLink ? "Link Copied!" : "Share"}</span>
            </button>
          </div>
        </div>

        {/* =================================================================== */}
        {/* COURSE HERO BANNER                                                  */}
        {/* =================================================================== */}
        <div className="relative rounded-[22px] overflow-hidden bg-[#14213D] text-white border border-white/10 shadow-[0_12px_32px_rgba(20,33,61,0.12)]">
          <img
            src={course.image}
            alt={course.name}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-15"
          />
          <div className="relative p-6 sm:p-10 lg:p-12 z-10 max-w-4xl space-y-5">
            <span className="bg-white/10 text-[#13B8A6] border border-white/15 text-xs font-mono font-medium uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
              <GraduationCap size={14} />
              <span>{course.category}</span>
            </span>

            <h1 className="fluid-h1 text-white">{course.name}</h1>

            <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-normal text-left max-w-3xl">
              {course.description}
            </p>

            {/* Quick Highlights Bar */}
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-white/5 p-3.5 rounded-[12px] border border-white/10">
                <span className="text-[#13B8A6] text-[11px] font-mono uppercase tracking-wider block">
                  Duration
                </span>
                <span className="font-semibold text-white mt-1 block">{course.duration}</span>
              </div>
              <div className="bg-white/5 p-3.5 rounded-[12px] border border-white/10">
                <span className="text-[#13B8A6] text-[11px] font-mono uppercase tracking-wider block">
                  Intake
                </span>
                <span className="font-semibold text-white mt-1 block">
                  {course.atAGlance?.intake || "100 Seats"}
                </span>
              </div>
              <div className="bg-white/5 p-3.5 rounded-[12px] border border-white/10">
                <span className="text-[#13B8A6] text-[11px] font-mono uppercase tracking-wider block">
                  Affiliation
                </span>
                <span className="font-semibold text-white mt-1 block">
                  {course.atAGlance?.affiliation || "Bengaluru North University"}
                </span>
              </div>
              <div className="bg-white/5 p-3.5 rounded-[12px] border border-white/10">
                <span className="text-[#13B8A6] text-[11px] font-mono uppercase tracking-wider block">
                  Coaching
                </span>
                <span className="font-semibold text-white mt-1 block">TRISHUL Model</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToApply}
                className="btn-primary"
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
              <h2 className="fluid-h4 text-[#14213D] flex items-center gap-2.5 border-b border-[#E5EAF1] pb-3">
                <BookOpenCheck className="text-[#3157D5] shrink-0" size={20} />
                <span>About the Course</span>
              </h2>
              <p className="text-[#475569] text-sm sm:text-base leading-relaxed text-left">
                {course.aboutText || course.description}
              </p>
            </section>

            {/* 2. Programme At a Glance */}
            {atAGlanceRows.length > 0 && (
              <section className="academic-card p-6 sm:p-8 space-y-4">
                <h2 className="fluid-h4 text-[#14213D] flex items-center gap-2.5 border-b border-[#E5EAF1] pb-3">
                  <Info className="text-[#3157D5] shrink-0" size={20} />
                  <span>Programme At a Glance</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {atAGlanceRows.map((row) => (
                    <div
                      key={row.label}
                      className="bg-[#F7F9FC] border border-[#E5EAF1] rounded-[12px] p-3.5 space-y-1"
                    >
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[#68758A]">
                        {row.label}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-[#14213D] leading-snug text-left">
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
                <h2 className="fluid-h4 text-[#14213D] flex items-center gap-2.5 border-b border-[#E5EAF1] pb-3">
                  <GraduationCap className="text-[#3157D5] shrink-0" size={20} />
                  <span>Why Choose {course.name} at Sri Vidya Chetana Degree College?</span>
                </h2>
                <ul className="space-y-3">
                  {course.whyChoose.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-xs sm:text-sm text-[#475569]"
                    >
                      <CheckCircle size={17} className="text-[#13B8A6] shrink-0 mt-0.5" />
                      <span className="leading-relaxed text-left">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 4. Key Benefits */}
            {course.keyBenefits && course.keyBenefits.length > 0 && (
              <section className="academic-card p-6 sm:p-8 space-y-4">
                <h2 className="fluid-h4 text-[#14213D] flex items-center gap-2.5 border-b border-[#E5EAF1] pb-3">
                  <CheckCircle className="text-[#3157D5] shrink-0" size={20} />
                  <span>Key Benefits</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {course.keyBenefits.map((benefit, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3.5 rounded-[12px] bg-[#F7F9FC] border border-[#E5EAF1] text-xs sm:text-sm text-[#475569]"
                    >
                      <Check size={15} className="text-[#3157D5] shrink-0 mt-0.5" />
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
                  <h2 className="fluid-h4 text-[#14213D] flex items-center gap-2.5">
                    <Award className="text-[#3157D5] shrink-0" size={20} />
                    <span>
                      TRISHUL Learning Model – Degree + Competitive Examination Preparation + Industry Skills
                    </span>
                  </h2>
                  <p className="text-[#475569] text-xs sm:text-sm mt-2 leading-relaxed text-left">
                    At Sri Vidya Chetana Degree College, every student benefits from our TRISHUL Learning Model, which integrates Academic Excellence, Competitive Examination Preparation, and Industry &amp; Employability Skills.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-[#F7F9FC] p-4 rounded-[12px] border border-[#E5EAF1] space-y-3">
                    <h3 className="font-mono font-medium text-xs uppercase tracking-wider text-[#3157D5] border-b border-[#E5EAF1] pb-2">
                      Academic Excellence
                    </h3>
                    <ul className="space-y-2 text-xs text-[#475569]">
                      {course.trishulModel.academic.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check size={13} className="text-[#13B8A6] mt-0.5 shrink-0" />
                          <span className="text-left leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#F7F9FC] p-4 rounded-[12px] border border-[#E5EAF1] space-y-3">
                    <h3 className="font-mono font-medium text-xs uppercase tracking-wider text-[#3157D5] border-b border-[#E5EAF1] pb-2">
                      Competitive Examination Prep
                    </h3>
                    <ul className="space-y-2 text-xs text-[#475569]">
                      {course.trishulModel.competitive.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check size={13} className="text-[#13B8A6] mt-0.5 shrink-0" />
                          <span className="text-left leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#F7F9FC] p-4 rounded-[12px] border border-[#E5EAF1] space-y-3">
                    <h3 className="font-mono font-medium text-xs uppercase tracking-wider text-[#3157D5] border-b border-[#E5EAF1] pb-2">
                      Industry &amp; Employability Skills
                    </h3>
                    <ul className="space-y-2 text-xs text-[#475569]">
                      {course.trishulModel.skills.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check size={13} className="text-[#13B8A6] mt-0.5 shrink-0" />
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
                <h2 className="fluid-h4 text-[#14213D] flex items-center gap-2.5 border-b border-[#E5EAF1] pb-3">
                  <Briefcase className="text-[#3157D5] shrink-0" size={20} />
                  <span>Career Opportunities</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.entries(course.careerOpportunities).map(([cat, roles]) => (
                    <div key={cat} className="space-y-2.5">
                      <h3 className="text-xs font-mono font-medium text-[#3157D5] uppercase tracking-wider">
                        {cat}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {roles.map((role, rIdx) => (
                          <span
                            key={rIdx}
                            className="bg-[#F7F9FC] text-[#202B3C] text-xs font-medium px-3 py-1 rounded-[8px] border border-[#E5EAF1]"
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
                <h2 className="fluid-h4 text-[#14213D] flex items-center gap-2.5 border-b border-[#E5EAF1] pb-3">
                  <IndianRupee className="text-[#3157D5] shrink-0" size={20} />
                  <span>Fee Structure</span>
                </h2>
                <div className="responsive-table-container rounded-[12px] border border-[#E5EAF1]">
                  <table className="min-w-full divide-y divide-[#E5EAF1] text-left text-xs sm:text-sm">
                    <thead className="bg-[#F7F9FC]">
                      <tr>
                        <th className="px-4 py-3 font-mono font-medium text-[#68758A] uppercase tracking-wider text-[11px]">
                          Academic Year
                        </th>
                        <th className="px-4 py-3 font-mono font-medium text-[#68758A] uppercase tracking-wider text-[11px]">
                          Tuition Fee
                        </th>
                        <th className="px-4 py-3 font-mono font-medium text-[#68758A] uppercase tracking-wider text-[11px]">
                          Coaching Fee
                        </th>
                        <th className="px-4 py-3 font-mono font-medium text-[#68758A] uppercase tracking-wider text-[11px]">
                          Total Fee
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5EAF1] bg-[#FFFFFF]">
                      {course.feeStructure.map((row, idx) => (
                        <tr key={idx} className="hover:bg-[#F7F9FC] transition-colors">
                          <td className="px-4 py-3 font-semibold text-[#14213D] whitespace-nowrap">
                            {row.year}
                          </td>
                          <td className="px-4 py-3 text-[#475569] font-mono whitespace-nowrap">
                            {row.tuitionFee}
                          </td>
                          <td className="px-4 py-3 text-[#475569] font-mono whitespace-nowrap">
                            {row.coachingFee}
                          </td>
                          <td className="px-4 py-3 font-bold text-[#3157D5] font-mono whitespace-nowrap">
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
                <h2 className="fluid-h4 text-[#14213D] flex items-center gap-2.5 border-b border-[#E5EAF1] pb-3">
                  <FileText className="text-[#3157D5] shrink-0" size={20} />
                  <span>Required Documents for Admission</span>
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {course.requiredDocuments.map((doc, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-[12px] bg-[#F7F9FC] border border-[#E5EAF1] text-xs sm:text-sm text-[#475569]"
                    >
                      <CheckCircle size={16} className="text-[#13B8A6] shrink-0 mt-0.5" />
                      <span className="leading-snug text-left">{doc}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 9. FAQs */}
            {course.faqs && course.faqs.length > 0 && (
              <section className="academic-card p-6 sm:p-8 space-y-4">
                <h2 className="fluid-h4 text-[#14213D] flex items-center gap-2.5 border-b border-[#E5EAF1] pb-3">
                  <HelpCircle className="text-[#3157D5] shrink-0" size={20} />
                  <span>Frequently Asked Questions</span>
                </h2>
                <div className="space-y-2.5">
                  {course.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div
                        key={idx}
                        className="rounded-[12px] border border-[#E5EAF1] bg-[#F7F9FC] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 font-semibold text-xs sm:text-sm text-[#14213D] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            size={16}
                            className={`shrink-0 transition-transform duration-150 ${
                              isOpen ? "rotate-180 text-[#3157D5]" : "text-[#68758A]"
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 pt-2 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-[#E5EAF1] bg-[#FFFFFF] text-left">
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
              <div className="bg-[#14213D] text-white p-6 sm:p-8 rounded-[16px] border border-white/10 font-semibold text-sm sm:text-base leading-relaxed text-center">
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
              <h3 className="text-xs font-mono font-medium text-[#3157D5] uppercase tracking-wider border-b border-[#E5EAF1] pb-3">
                Course Summary
              </h3>

              <div className="space-y-3 text-xs text-[#475569] font-medium">
                <div className="flex justify-between gap-3 border-b border-[#E5EAF1] pb-2.5">
                  <span className="text-[#68758A] shrink-0">Duration:</span>
                  <span className="font-semibold text-[#14213D] text-right">{course.duration}</span>
                </div>
                <div className="flex justify-between gap-3 border-b border-[#E5EAF1] pb-2.5">
                  <span className="text-[#68758A] shrink-0">Eligibility:</span>
                  <span className="font-semibold text-[#14213D] text-right">{course.eligibility}</span>
                </div>
                <div className="flex justify-between gap-3 border-b border-[#E5EAF1] pb-2.5">
                  <span className="text-[#68758A] shrink-0">Intake:</span>
                  <span className="font-semibold text-[#14213D] text-right">
                    {course.atAGlance?.intake || "100 Seats"}
                  </span>
                </div>
                {course.atAGlance?.mediumOfInstruction && (
                  <div className="flex justify-between gap-3 border-b border-[#E5EAF1] pb-2.5">
                    <span className="text-[#68758A] shrink-0">Medium:</span>
                    <span className="font-semibold text-[#14213D] text-right">
                      {course.atAGlance.mediumOfInstruction}
                    </span>
                  </div>
                )}
                <div className="flex justify-between gap-3 pb-1">
                  <span className="text-[#68758A] shrink-0">Affiliation:</span>
                  <span className="font-semibold text-[#3157D5] text-right">
                    {course.atAGlance?.affiliation || "Bengaluru North University"}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={scrollToApply}
                className="btn-primary w-full"
              >
                Apply for {course.name.split(" ")[0]}
              </button>

              <Link
                to="/courses"
                className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#3157D5] py-2 transition-colors"
              >
                <ArrowLeft size={14} />
                <span>Back to All Courses</span>
              </Link>
            </div>

            {/* Recommended Programs */}
            <div className="academic-card p-6 space-y-4">
              <h3 className="text-xs font-mono font-medium text-[#3157D5] uppercase tracking-wider border-b border-[#E5EAF1] pb-3">
                Recommended Programs
              </h3>

              <div className="space-y-2.5">
                {relatedCourses.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/courses/${rel.slug || rel.id}`}
                    className="block p-3.5 rounded-[12px] bg-[#F7F9FC] hover:bg-[#F1F5F9] border border-[#E5EAF1] hover:border-[#3157D5]/40 transition-colors group"
                  >
                    <h4 className="text-xs font-bold text-[#14213D] group-hover:text-[#3157D5]">
                      {rel.name}
                    </h4>
                    <p className="text-[11px] text-[#68758A] mt-0.5 text-left">{rel.duration}</p>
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
