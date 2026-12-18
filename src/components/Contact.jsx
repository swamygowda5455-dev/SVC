import React from "react";
import { useLocation } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import Admissions from "./Admissions.jsx";
import SEO from "./SEO.jsx";

export default function Contact({ branding, admissions, courses }) {
  const location = useLocation();
  const isStandalonePage = location.pathname === "/contact";
  const phoneHref = `tel:${(branding?.phone || "+91 94481 23456").replace(/\s+/g, "")}`;

  return (
    <section
      id="contact"
      className={`bg-slate-50 scroll-mt-10 ${isStandalonePage ? "min-h-screen" : "py-14 sm:py-20 border-t border-slate-200/80"}`}
    >
      {isStandalonePage && (
        <SEO
          title="Contact Us & Campus Location | Sri Vidya Chetana Degree College"
          description="Contact Sri Vidya Chetana Degree College in Chintamani, Chikkaballapura, Karnataka. Call +91 94481 23456 or email admissions@srividyachetana.edu.in for admission enquiries."
          canonical="https://srividyachetana.in/contact"
          breadcrumbs={[
            { name: "Home", url: "https://srividyachetana.in/" },
            { name: "Contact Us", url: "https://srividyachetana.in/contact" }
          ]}
        />
      )}

      {isStandalonePage ? (
        <div className="bg-[#0B192C] text-white border-b border-amber-400/20 py-14 sm:py-20 mb-12 sm:mb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <span className="inline-block text-[#FBBF24] text-[11px] font-extrabold tracking-[0.2em] uppercase bg-amber-400/10 border border-amber-400/30 px-4 py-1.5 rounded-full">
                CONNECT WITH US
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
                Contact Academic Office
              </h1>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
                Have questions about credits, campus tours, or enrollment procedures? Reach out directly.
              </p>
              <div className="w-16 h-1 bg-[#FBBF24] mx-auto rounded-full" />
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="inline-block text-[#1E3A8A] text-[11px] font-extrabold tracking-[0.2em] uppercase bg-amber-50 border border-amber-300/80 px-4 py-1.5 rounded-full">
              CONNECT WITH US
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1E3A8A] tracking-tight font-display">
              Contact Academic Office
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm text-center">
              Have questions about credits, campus tours, or enrollment procedures? Reach out directly.
            </p>
            <div className="w-16 h-1 bg-[#F59E0B] mx-auto rounded-full" />
          </div>
        </div>
      )}

      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isStandalonePage ? "pb-16" : ""}`}>
        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Column Left (5/12): Contact Info & Google Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="academic-card p-6 sm:p-8 space-y-6">
              {isStandalonePage ? (
                <h2 className="text-lg font-extrabold font-display text-[#1E3A8A] border-b border-slate-100 pb-3">
                  Campus Headquarters
                </h2>
              ) : (
                <h3 className="text-lg font-extrabold font-display text-[#1E3A8A] border-b border-slate-100 pb-3">
                  Campus Headquarters
                </h3>
              )}

              <div className="space-y-5">
                {/* Physical Location */}
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 bg-amber-50 text-[#1E3A8A] rounded-xl border border-amber-200/80 flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Address
                    </p>
                    <p className="text-slate-800 text-xs sm:text-sm font-semibold leading-relaxed mt-1 text-left">
                      {branding.address}
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 bg-amber-50 text-[#1E3A8A] rounded-xl border border-amber-200/80 flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Admissions Telephone
                    </p>
                    <a
                      href={phoneHref}
                      className="text-[#1E3A8A] hover:text-amber-600 text-xs sm:text-sm font-bold mt-1 block transition-colors"
                    >
                      {branding.phone}
                    </a>
                    <p className="text-[11px] text-slate-500 mt-0.5 text-left">
                      Mon - Sat (09:00 AM - 05:00 PM)
                    </p>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 bg-amber-50 text-[#1E3A8A] rounded-xl border border-amber-200/80 flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Email Correspondence
                    </p>
                    <a
                      href={`mailto:${branding.email}`}
                      className="text-[#1E3A8A] hover:text-amber-600 text-xs sm:text-sm font-bold mt-1 block transition-colors break-all"
                    >
                      {branding.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="h-64 rounded-2xl overflow-hidden border border-slate-200 shadow-xs bg-white">
              <iframe
                title="Sri Vidya Chetana Degree College Campus Map"
                src="https://maps.google.com/maps?q=Chintamani,%20Chikkaballapura,%20Karnataka,%20India&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Column Right (7/12): Admissions Enquiry Form */}
          <div className="lg:col-span-7">
            <Admissions
              onlyForm={true}
              branding={branding}
              admissions={admissions}
              courses={courses}
              formId="Contact_Admissions_Form"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
