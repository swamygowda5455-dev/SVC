import React, { useState } from "react";
import {
  CheckCircle2,
  ClipboardList,
  Info,
  Clock,
  FileText,
  ArrowRight,
  AlertCircle,
  User,
  Mail,
  Phone,
  MapPin,
  RefreshCw,
  BookOpen,
  ChevronRight
} from "lucide-react";
import SEO from "./SEO.jsx";

// Standard list of Karnataka's 31 districts for the dropdown selection
const KARNATAKA_DISTRICTS = [
  "Bagalkot",
  "Ballari (Bellary)",
  "Belagavi (Belgaum)",
  "Bengaluru Rural",
  "Bengaluru Urban",
  "Bidar",
  "Chamarajanagar",
  "Chikkaballapur",
  "Chikkamagaluru",
  "Chitradurga",
  "Dakshina Kannada",
  "Davanagere",
  "Dharwad",
  "Gadag",
  "Hassan",
  "Haveri",
  "Kalaburagi (Gulbarga)",
  "Kodagu",
  "Kolar",
  "Koppal",
  "Mandya",
  "Mysuru (Mysore)",
  "Raichur",
  "Ramanagara",
  "Shivamogga (Shimoga)",
  "Tumakuru (Tumkur)",
  "Udupi",
  "Uttara Kannada",
  "Vijayapura (Bijapur)",
  "Vijayanagara",
  "Yadgir"
];

export default function Admissions({
  admissions,
  branding,
  courses = [],
  defaultCourse = null,
  onlyForm = false,
  formId = "Admissions_Enquiry_Form"
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    district: "Chikkaballapur",
    course: defaultCourse || courses[0]?.name || "Bachelor of Arts (B.A.)",
    pucMarks: "",
    message: ""
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [validationError, setValidationError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError(null);
    if (submitError) setSubmitError(null);
  };

  const validateForm = () => {
    const name = formData.fullName.trim();
    const email = formData.email.trim();
    const phoneDigits = formData.phone.replace(/\D/g, "");

    if (!name || !email || !phoneDigits || !formData.district || !formData.course) {
      return "Please fill in all required fields.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return "Please enter a valid email address.";
    }
    if (phoneDigits.length < 10) {
      return "Please enter a valid 10-digit phone number.";
    }
    if (formData.pucMarks !== "") {
      const marks = Number(formData.pucMarks);
      if (Number.isNaN(marks) || marks < 35 || marks > 100) {
        return "Please enter a valid 12th / PUC percentage between 35 and 100.";
      }
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errorMsg = validateForm();
    if (errorMsg) {
      setValidationError(errorMsg);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    setValidationError(null);

    const targetFormId =
      formId || (onlyForm ? "Contact_Admissions_Form" : "Admissions_Enquiry_Form");
    const apiUrl = `https://prod-cb.snap.pe/chatbot/rest/v1/WPFormLead?client_name=SPARDHALINES&client_key=b31d5524-131c-44f2-af40-f76119d02e91&form_id=${encodeURIComponent(targetFormId)}&source=Website`;

    const payload = {
      name: formData.fullName.trim(),
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      mobile: formData.phone.trim(),
      district: formData.district,
      course: formData.course,
      pucMarks: formData.pucMarks || "",
      message: formData.message.trim(),
      form_id: targetFormId,
      source: "Website"
    };

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Submission returned status ${response.status}`);
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        `We could not confirm your online submission right now. Please contact our Admissions Office directly at ${
          branding?.phone || "+91 94481 23456"
        } or ${branding?.email || "admissions@srividyachetana.edu.in"}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmitError(null);
    setValidationError(null);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      district: "Chikkaballapur",
      course: defaultCourse || courses[0]?.name || "Bachelor of Arts (B.A.)",
      pucMarks: "",
      message: ""
    });
  };

  const fieldIdPrefix = onlyForm ? "contact-adm" : "main-adm";

  const renderFormContent = () => (
    <>
      {!submitting && !submitted && (
        <div className="academic-card overflow-hidden">
          <div className="bg-[#0B192C] p-5 sm:p-6 text-white border-b border-amber-400/20 flex items-center gap-3.5">
            <div className="p-2.5 bg-amber-400/15 border border-amber-400/30 rounded-xl shrink-0">
              <FileText size={20} className="text-[#FBBF24]" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-extrabold font-display leading-tight">
                Provisional Registration
              </h3>
              <p className="text-[11px] text-slate-300 mt-0.5 font-medium">
                Fill in your details to connect with our admissions team
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-5">
            {validationError && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-semibold flex items-start gap-2.5"
              >
                <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
                <span>{validationError}</span>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="p-4 rounded-xl bg-amber-50 border border-amber-300 text-slate-800 text-xs font-semibold flex items-start gap-2.5"
              >
                <AlertCircle size={16} className="text-amber-700 shrink-0 mt-0.5" />
                <span className="leading-relaxed text-left">{submitError}</span>
              </div>
            )}

            {/* Two Column Grid Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name */}
              <div>
                <label
                  htmlFor={`${fieldIdPrefix}-fullName`}
                  className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5"
                >
                  Full Name *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                    <User size={15} />
                  </span>
                  <input
                    id={`${fieldIdPrefix}-fullName`}
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-[#1E3A8A] rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-800 transition-colors focus:outline-none focus:bg-white"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor={`${fieldIdPrefix}-email`}
                  className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5"
                >
                  Email Address *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                    <Mail size={15} />
                  </span>
                  <input
                    id={`${fieldIdPrefix}-email`}
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="ramesh@gmail.com"
                    className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-[#1E3A8A] rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-800 transition-colors focus:outline-none focus:bg-white"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Phone */}
              <div>
                <label
                  htmlFor={`${fieldIdPrefix}-phone`}
                  className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5"
                >
                  Phone Number *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                    <Phone size={15} />
                  </span>
                  <input
                    id={`${fieldIdPrefix}-phone`}
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. 9845012345"
                    className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-[#1E3A8A] rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-800 transition-colors focus:outline-none focus:bg-white"
                    required
                  />
                </div>
              </div>

              {/* Districts Dropdown */}
              <div>
                <label
                  htmlFor={`${fieldIdPrefix}-district`}
                  className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5"
                >
                  District (Karnataka) *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                    <MapPin size={15} />
                  </span>
                  <select
                    id={`${fieldIdPrefix}-district`}
                    name="district"
                    value={formData.district}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-[#1E3A8A] rounded-xl pl-10 pr-9 py-3 text-xs sm:text-sm text-slate-800 transition-colors focus:outline-none focus:bg-white appearance-none cursor-pointer"
                    required
                  >
                    {KARNATAKA_DISTRICTS.map((district) => (
                      <option key={district} value={district}>
                        {district}
                      </option>
                    ))}
                  </select>
                  <span className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 pointer-events-none">
                    <ChevronRight size={14} className="transform rotate-90" />
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Select Course */}
              <div>
                <label
                  htmlFor={`${fieldIdPrefix}-course`}
                  className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5"
                >
                  Programme Choice *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                    <BookOpen size={15} />
                  </span>
                  <select
                    id={`${fieldIdPrefix}-course`}
                    name="course"
                    value={formData.course}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-[#1E3A8A] rounded-xl pl-10 pr-9 py-3 text-xs sm:text-sm text-slate-800 transition-colors focus:outline-none focus:bg-white appearance-none cursor-pointer"
                    required
                  >
                    {courses && courses.length > 0 ? (
                      courses.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))
                    ) : (
                      <>
                        <option value="Bachelor of Arts (B.A.)">Bachelor of Arts (B.A.)</option>
                        <option value="Bachelor of Commerce (B.Com.)">Bachelor of Commerce (B.Com.)</option>
                        <option value="Bachelor of Science (B.Sc.)">Bachelor of Science (B.Sc.)</option>
                        <option value="Bachelor of Business Administration (BBA)">
                          Bachelor of Business Administration (BBA)
                        </option>
                        <option value="Bachelor of Computer Applications (BCA)">
                          Bachelor of Computer Applications (BCA)
                        </option>
                      </>
                    )}
                  </select>
                  <span className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 pointer-events-none">
                    <ChevronRight size={14} className="transform rotate-90" />
                  </span>
                </div>
              </div>

              {/* PUC Marks Percentage */}
              <div>
                <label
                  htmlFor={`${fieldIdPrefix}-pucMarks`}
                  className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5"
                >
                  12th / PUC Percentage (%)
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                    <ClipboardList size={15} />
                  </span>
                  <input
                    id={`${fieldIdPrefix}-pucMarks`}
                    type="number"
                    name="pucMarks"
                    value={formData.pucMarks}
                    onChange={handleInputChange}
                    placeholder="e.g. 84.5"
                    step="0.01"
                    min="35"
                    max="100"
                    className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-[#1E3A8A] rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-800 transition-colors focus:outline-none focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Additional Queries */}
            <div>
              <label
                htmlFor={`${fieldIdPrefix}-message`}
                className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5"
              >
                Additional Queries / Message
              </label>
              <textarea
                id={`${fieldIdPrefix}-message`}
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Enter details on credit transfers, fees, hostel rooms, etc. (Optional)"
                rows={3}
                className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-[#1E3A8A] rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-800 transition-colors focus:outline-none focus:bg-white resize-none"
              />
            </div>

            {/* Privacy notice */}
            <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 flex gap-2.5 items-start">
              <AlertCircle size={15} className="text-[#1E3A8A] shrink-0 mt-0.5" />
              <span className="text-[11px] text-slate-600 leading-relaxed font-medium text-left">
                Your details will be securely shared with the official Sri Vidya Chetana Degree College Admissions Office.
              </span>
            </div>

            {/* Submit Action */}
            <div className="flex justify-end pt-1">
              <button
                type="submit"
                className="w-full sm:w-auto bg-[#1E3A8A] hover:bg-[#0B192C] text-[#FBBF24] font-bold text-xs sm:text-sm px-8 py-3.5 rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider min-h-[46px]"
              >
                <span>Submit Admission Request</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Submitting Loading State */}
      {submitting && (
        <div className="academic-card p-10 flex flex-col justify-center items-center gap-4 text-center min-h-[360px]">
          <div className="w-10 h-10 border-4 border-[#1E3A8A] border-t-[#F59E0B] rounded-full animate-spin" />
          <h3 className="text-lg font-extrabold text-[#1E3A8A] font-display">
            Submitting Your Enquiry...
          </h3>
          <p className="text-slate-500 text-xs sm:text-sm max-w-xs leading-relaxed text-center">
            Connecting with Sri Vidya Chetana admissions portal...
          </p>
        </div>
      )}

      {/* Success Confirmation State */}
      {submitted && (
        <div className="academic-card overflow-hidden text-center p-6 sm:p-8 space-y-6">
          <div className="w-14 h-14 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 size={30} />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-extrabold font-display text-emerald-700">
              Enquiry Submitted Successfully!
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm max-w-md mx-auto leading-relaxed text-center">
              Thank you, <strong>{formData.fullName}</strong>. Your enquiry for{" "}
              <strong>{formData.course}</strong> has been received by our Admissions Academic Office.
            </p>
          </div>

          <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 text-left space-y-2.5 text-xs max-w-md mx-auto text-slate-800">
            <div className="border-b border-slate-200 pb-2 flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Submission Details
              </span>
              <span className="text-emerald-700 font-bold text-[10px] uppercase">
                Recorded
              </span>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <p><span className="text-slate-400 font-semibold">Student Name:</span> {formData.fullName}</p>
              <p><span className="text-slate-400 font-semibold">Phone:</span> {formData.phone}</p>
              <p><span className="text-slate-400 font-semibold">Email:</span> {formData.email}</p>
              <p><span className="text-slate-400 font-semibold">Programme:</span> {formData.course}</p>
              <p><span className="text-slate-400 font-semibold">District:</span> {formData.district}</p>
              {formData.pucMarks && (
                <p><span className="text-slate-400 font-semibold">12th / PUC Percentage:</span> {formData.pucMarks}%</p>
              )}
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-3 bg-[#1E3A8A] hover:bg-[#0B192C] text-[#FBBF24] font-bold text-xs rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer transition-colors min-h-[44px]"
            >
              <RefreshCw size={14} />
              <span>Submit Another Enquiry</span>
            </button>
          </div>
        </div>
      )}
    </>
  );

  if (onlyForm) {
    return <div className="w-full">{renderFormContent()}</div>;
  }

  return (
    <section id="admissions" className="bg-slate-50 text-slate-800 scroll-mt-10">
      <SEO
        title="Admissions 2026-27 | Apply Online | Sri Vidya Chetana Degree College"
        description="Admissions open for Academic Year 2026–27 at Sri Vidya Chetana Degree College for B.A., B.Com., B.Sc., BBA, and BCA with integrated competitive exam coaching."
        canonical="https://srividyachetana.in/admissions"
        breadcrumbs={[
          { name: "Home", url: "https://srividyachetana.in/" },
          { name: "Admissions", url: "https://srividyachetana.in/admissions" }
        ]}
      />

      {/* Hero Header */}
      <div className="bg-[#0B192C] text-white border-b border-amber-400/20 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#FBBF24] text-[11px] font-extrabold tracking-[0.2em] uppercase bg-amber-400/10 border border-amber-400/30 px-4 py-1.5 rounded-full">
              ENROLLMENT PORTAL
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
              Provisional Admission Registration
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              {admissions?.tagline || "Affiliated to Bengaluru North University. Build your career with our Integrated Degree Programme."}
            </p>
            <div className="w-16 h-1 bg-[#FBBF24] mx-auto rounded-full" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column (5/12) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="academic-card p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                <Info size={20} className="text-[#F59E0B] shrink-0" />
                <h2 className="text-lg font-extrabold text-[#1E3A8A] font-display">
                  Admissions Information
                </h2>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">
                  Enrollment Cycle
                </p>
                <p className="text-sm sm:text-base font-extrabold text-[#1E3A8A] text-left">
                  {admissions?.status || "Admissions Open for Academic Year 2026–27"}
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">
                  Eligibility Criteria
                </p>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed text-left">
                  {admissions?.eligibility ||
                    "Candidates who have passed 10+2 / Karnataka PUC or equivalent examination from a recognized board are eligible to apply."}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-2.5 text-xs text-slate-500 font-medium">
                <Clock size={15} className="text-[#F59E0B] shrink-0" />
                <span>Admissions closing shortly for current batch</span>
              </div>
            </div>

            <div className="academic-card p-6 sm:p-8 space-y-5">
              <h2 className="text-lg font-extrabold font-display text-[#1E3A8A] flex items-center gap-2.5 border-b border-slate-100 pb-3">
                <ClipboardList className="text-[#F59E0B] shrink-0" size={20} />
                <span>3-Step Simple Process</span>
              </h2>

              <div className="space-y-5">
                {(
                  admissions?.steps || [
                    {
                      num: "01",
                      title: "Submit Online Registration",
                      desc: "Fill out the provisional registration form with your accurate academic details."
                    },
                    {
                      num: "02",
                      title: "Document Verification",
                      desc: "Our admissions office will reach out and review your 10th and 12th marks cards."
                    },
                    {
                      num: "03",
                      title: "Confirmation & Seat Allotment",
                      desc: "Complete seat allotment and start your integrated degree with competitive coaching."
                    }
                  ]
                ).map((step, index) => (
                  <div key={index} className="flex gap-3.5 items-start">
                    <div className="w-8 h-8 rounded-lg bg-amber-50 text-[#1E3A8A] border border-amber-200 font-extrabold text-xs flex items-center justify-center shrink-0">
                      {step.num}
                    </div>
                    <div>
                      <h3 className="text-xs sm:text-sm font-bold text-[#1E3A8A] leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-slate-600 text-xs mt-1 leading-relaxed text-left">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (7/12) */}
          <div className="lg:col-span-7">{renderFormContent()}</div>
        </div>
      </div>
    </section>
  );
}
