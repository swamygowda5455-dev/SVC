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
      className={`bg-[#F7F9FC] scroll-mt-10 ${
        isStandalonePage ? "min-h-screen" : "section-padding border-t border-[#E5EAF1]"
      }`}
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
        <div className="bg-[#14213D] text-white border-b border-white/10 py-14 sm:py-20 mb-12 sm:mb-16">
          <div className="container-site">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <span className="inline-block text-[#13B8A6] text-xs font-mono font-medium uppercase tracking-wider bg-white/5 border border-white/15 px-3.5 py-1 rounded-full">
                Connect With Us
              </span>
              <h1 className="fluid-h1 text-white">Contact Academic Office</h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
                Have questions about credits, campus tours, or enrollment procedures? Reach out directly.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="container-site">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="inline-block text-[#3157D5] text-xs font-mono font-medium uppercase tracking-wider bg-[#FFFFFF] border border-[#E5EAF1] px-3.5 py-1 rounded-full">
              Connect With Us
            </span>
            <h2 className="fluid-h2 text-[#14213D]">Contact Academic Office</h2>
            <p className="text-[#475569] text-xs sm:text-sm text-center">
              Have questions about credits, campus tours, or enrollment procedures? Reach out directly.
            </p>
          </div>
        </div>
      )}

      <div className={`container-site ${isStandalonePage ? "pb-16" : ""}`}>
        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Column Left (5/12): Contact Info & Google Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="academic-card p-6 sm:p-8 space-y-6">
              {isStandalonePage ? (
                <h2 className="text-lg font-bold font-display text-[#14213D] border-b border-[#E5EAF1] pb-3">
                  Campus Headquarters
                </h2>
              ) : (
                <h3 className="text-lg font-bold font-display text-[#14213D] border-b border-[#E5EAF1] pb-3">
                  Campus Headquarters
                </h3>
              )}

              <div className="space-y-5">
                {/* Physical Location */}
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 bg-[#F7F9FC] text-[#3157D5] rounded-[10px] border border-[#E5EAF1] flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="text-[11px] font-mono text-[#68758A] uppercase tracking-wider">
                      Address
                    </p>
                    <p className="text-[#202B3C] text-xs sm:text-sm font-semibold leading-relaxed mt-1 text-left">
                      {branding.address}
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 bg-[#F7F9FC] text-[#3157D5] rounded-[10px] border border-[#E5EAF1] flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </span>
                  <div>
                    <p className="text-[11px] font-mono text-[#68758A] uppercase tracking-wider">
                      Admissions Telephone
                    </p>
                    <a
                      href={phoneHref}
                      className="text-[#3157D5] hover:text-[#2546B8] text-xs sm:text-sm font-semibold mt-1 block transition-colors"
                    >
                      {branding.phone}
                    </a>
                    <p className="text-[11px] text-[#68758A] mt-0.5 text-left">
                      Mon - Sat (09:00 AM - 05:00 PM)
                    </p>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 bg-[#F7F9FC] text-[#3157D5] rounded-[10px] border border-[#E5EAF1] flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-[#68758A] uppercase tracking-wider">
                      Email Correspondence
                    </p>
                    <a
                      href={`mailto:${branding.email}`}
                      className="text-[#3157D5] hover:text-[#2546B8] text-xs sm:text-sm font-semibold mt-1 block transition-colors break-all"
                    >
                      {branding.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="h-64 rounded-[16px] overflow-hidden border border-[#E5EAF1] shadow-[0_4px_20px_rgba(20,33,61,0.05)] bg-[#FFFFFF]">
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
