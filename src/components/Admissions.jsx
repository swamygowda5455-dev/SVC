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
          <div className="bg-[#14213D] p-5 sm:p-6 text-white border-b border-white/10 flex items-center gap-3.5">
            <div className="p-2.5 bg-white/10 border border-white/15 rounded-[10px] shrink-0">
              <FileText size={20} className="text-[#13B8A6]" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold font-display leading-tight">
                Provisional Registration
              </h3>
              <p className="text-xs text-slate-300 mt-0.5 font-normal">
                Fill in your details to connect with our admissions team
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-5">
            {validationError && (
              <div
                role="alert"
                className="p-3.5 rounded-[10px] bg-red-50 border border-red-200 text-red-800 text-xs font-medium flex items-start gap-2.5"
              >
                <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
                <span>{validationError}</span>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="p-4 rounded-[10px] bg-[#F7F9FC] border border-[#3157D5]/40 text-[#14213D] text-xs font-medium flex items-start gap-2.5"
              >
                <AlertCircle size={16} className="text-[#3157D5] shrink-0 mt-0.5" />
                <span className="leading-relaxed text-left">{submitError}</span>
              </div>
            )}

            {/* Two Column Grid Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name */}
              <div>
                <label
                  htmlFor={`${fieldIdPrefix}-fullName`}
                  className="block text-xs font-semibold text-[#202B3C] mb-1.5"
                >
                  Full Name *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#68758A] pointer-events-none">
                    <User size={15} />
                  </span>
                  <input
                    id={`${fieldIdPrefix}-fullName`}
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="e.g. Ramesh Kumar"
                    className="form-input pl-10"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor={`${fieldIdPrefix}-email`}
                  className="block text-xs font-semibold text-[#202B3C] mb-1.5"
                >
                  Email Address *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#68758A] pointer-events-none">
                    <Mail size={15} />
                  </span>
                  <input
                    id={`${fieldIdPrefix}-email`}
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="ramesh@gmail.com"
                    className="form-input pl-10"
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
                  className="block text-xs font-semibold text-[#202B3C] mb-1.5"
                >
                  Phone Number *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#68758A] pointer-events-none">
                    <Phone size={15} />
                  </span>
                  <input
                    id={`${fieldIdPrefix}-phone`}
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. 9845012345"
                    className="form-input pl-10"
                    required
                  />
                </div>
              </div>

              {/* Districts Dropdown */}
              <div>
                <label
                  htmlFor={`${fieldIdPrefix}-district`}
                  className="block text-xs font-semibold text-[#202B3C] mb-1.5"
                >
                  District (Karnataka) *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#68758A] pointer-events-none">
                    <MapPin size={15} />
                  </span>
                  <select
                    id={`${fieldIdPrefix}-district`}
                    name="district"
                    value={formData.district}
                    onChange={handleInputChange}
                    className="form-input pl-10 pr-9 appearance-none cursor-pointer"
                    required
                  >
                    {KARNATAKA_DISTRICTS.map((district) => (
                      <option key={district} value={district}>
                        {district}
                      </option>
                    ))}
                  </select>
                  <span className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#68758A] pointer-events-none">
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
                  className="block text-xs font-semibold text-[#202B3C] mb-1.5"
                >
                  Programme Choice *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#68758A] pointer-events-none">
                    <BookOpen size={15} />
                  </span>
                  <select
                    id={`${fieldIdPrefix}-course`}
                    name="course"
                    value={formData.course}
                    onChange={handleInputChange}
                    className="form-input pl-10 pr-9 appearance-none cursor-pointer"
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
                  <span className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#68758A] pointer-events-none">
                    <ChevronRight size={14} className="transform rotate-90" />
                  </span>
                </div>
              </div>

              {/* PUC Marks Percentage */}
              <div>
                <label
                  htmlFor={`${fieldIdPrefix}-pucMarks`}
                  className="block text-xs font-semibold text-[#202B3C] mb-1.5"
                >
                  12th / PUC Percentage (%)
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#68758A] pointer-events-none">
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
                    className="form-input pl-10"
                  />
                </div>
              </div>
            </div>

            {/* Additional Queries */}
            <div>
              <label
                htmlFor={`${fieldIdPrefix}-message`}
                className="block text-xs font-semibold text-[#202B3C] mb-1.5"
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
                className="form-input resize-none"
              />
            </div>

            {/* Privacy notice */}
            <div className="bg-[#F7F9FC] border border-[#E5EAF1] rounded-[10px] p-3.5 flex gap-2.5 items-start">
              <AlertCircle size={15} className="text-[#3157D5] shrink-0 mt-0.5" />
              <span className="text-xs text-[#475569] leading-relaxed text-left">
                Your details will be securely shared with the official Sri Vidya Chetana Degree College Admissions Office.
              </span>
            </div>

            {/* Submit Action */}
            <div className="flex justify-end pt-1">
              <button type="submit" className="btn-primary w-full sm:w-auto">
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
          <div className="w-10 h-10 border-4 border-[#E5EAF1] border-t-[#3157D5] rounded-full animate-spin" />
          <h3 className="text-lg font-bold text-[#14213D] font-display">
            Submitting Your Enquiry...
          </h3>
          <p className="text-[#475569] text-xs sm:text-sm max-w-xs leading-relaxed text-center">
            Connecting with Sri Vidya Chetana admissions portal...
          </p>
        </div>
      )}

      {/* Success Confirmation State */}
      {submitted && (
        <div className="academic-card overflow-hidden text-center p-6 sm:p-8 space-y-6">
          <div className="w-14 h-14 bg-[#13B8A6]/10 text-[#13B8A6] border border-[#13B8A6]/30 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 size={28} />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold font-display text-[#14213D]">
              Enquiry Submitted Successfully!
            </h3>
            <p className="text-[#475569] text-xs sm:text-sm max-w-md mx-auto leading-relaxed text-center">
              Thank you, <strong>{formData.fullName}</strong>. Your enquiry for{" "}
              <strong>{formData.course}</strong> has been received by our Admissions Academic Office.
            </p>
          </div>

          <div className="bg-[#F7F9FC] p-5 rounded-[12px] border border-[#E5EAF1] text-left space-y-2.5 text-xs max-w-md mx-auto text-[#202B3C]">
            <div className="border-b border-[#E5EAF1] pb-2 flex justify-between items-center">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#68758A]">
                Submission Details
              </span>
              <span className="text-[#13B8A6] font-mono font-semibold text-[11px] uppercase">
                Recorded
              </span>
            </div>
            <div className="space-y-1.5 text-[#475569]">
              <p><span className="text-[#68758A] font-medium">Student Name:</span> {formData.fullName}</p>
              <p><span className="text-[#68758A] font-medium">Phone:</span> {formData.phone}</p>
              <p><span className="text-[#68758A] font-medium">Email:</span> {formData.email}</p>
              <p><span className="text-[#68758A] font-medium">Programme:</span> {formData.course}</p>
              <p><span className="text-[#68758A] font-medium">District:</span> {formData.district}</p>
              {formData.pucMarks && (
                <p><span className="text-[#68758A] font-medium">12th / PUC Percentage:</span> {formData.pucMarks}%</p>
              )}
            </div>
          </div>

          <div>
            <button type="button" onClick={handleReset} className="btn-primary text-xs">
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
    <section id="admissions" className="bg-[#F7F9FC] text-[#202B3C] scroll-mt-10 min-h-screen">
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
      <div className="bg-[#14213D] text-white border-b border-white/10 py-14 sm:py-20">
        <div className="container-site">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#13B8A6] text-xs font-mono font-medium uppercase tracking-wider bg-white/5 border border-white/15 px-3.5 py-1 rounded-full">
              Enrollment Portal
            </span>
            <h1 className="fluid-h1 text-white">Provisional Admission Registration</h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              {admissions?.tagline || "Affiliated to Bengaluru North University. Build your career with our Integrated Degree Programme."}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container-site py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column (5/12) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="academic-card p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5 border-b border-[#E5EAF1] pb-3">
                <Info size={20} className="text-[#3157D5] shrink-0" />
                <h2 className="text-lg font-bold text-[#14213D] font-display">
                  Admissions Information
                </h2>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] font-mono text-[#68758A] uppercase tracking-wider">
                  Enrollment Cycle
                </p>
                <p className="text-sm sm:text-base font-bold text-[#14213D] text-left">
                  {admissions?.status || "Admissions Open for Academic Year 2026–27"}
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] font-mono text-[#68758A] uppercase tracking-wider">
                  Eligibility Criteria
                </p>
                <p className="text-[#475569] text-xs sm:text-sm leading-relaxed text-left">
                  {admissions?.eligibility ||
                    "Candidates who have passed 10+2 / Karnataka PUC or equivalent examination from a recognized board are eligible to apply."}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5EAF1] flex items-center gap-2.5 text-xs text-[#68758A] font-medium">
                <Clock size={15} className="text-[#13B8A6] shrink-0" />
                <span>Admissions closing shortly for current batch</span>
              </div>
            </div>

            <div className="academic-card p-6 sm:p-8 space-y-5">
              <h2 className="text-lg font-bold font-display text-[#14213D] flex items-center gap-2.5 border-b border-[#E5EAF1] pb-3">
                <ClipboardList className="text-[#3157D5] shrink-0" size={20} />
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
                    <div className="w-8 h-8 rounded-[8px] bg-[#F7F9FC] text-[#3157D5] border border-[#E5EAF1] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      {step.num}
                    </div>
                    <div>
                      <h3 className="text-xs sm:text-sm font-bold text-[#14213D] leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-[#475569] text-xs mt-1 leading-relaxed text-left">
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
