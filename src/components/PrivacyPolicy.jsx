import React from "react";
import { PRIVACY_POLICY_DATA } from "../privacypolicy.js";
import { ShieldCheck } from "lucide-react";
import SEO from "./SEO.jsx";

export default function PrivacyPolicy({ isModal = false }) {
  const data = PRIVACY_POLICY_DATA;

  return (
    <div className={isModal ? "p-4 sm:p-6 text-[#202B3C]" : "bg-[#F7F9FC] min-h-screen text-[#202B3C]"}>
      {!isModal && (
        <SEO
          title="Privacy Policy | Sri Vidya Chetana Degree College"
          description="Official Privacy Policy of Sri Vidya Chetana Degree College. Read how we protect student and visitor personal data and ensure information security."
          canonical="https://srividyachetana.in/privacy-policy"
          breadcrumbs={[
            { name: "Home", url: "https://srividyachetana.in/" },
            { name: "Privacy Policy", url: "https://srividyachetana.in/privacy-policy" }
          ]}
        />
      )}

      {/* Header Banner */}
      {!isModal ? (
        <section className="bg-[#14213D] text-white border-b border-white/10 py-14 sm:py-20">
          <div className="container-narrow text-center space-y-3">
            <span className="inline-flex items-center gap-1.5 bg-white/5 text-[#13B8A6] border border-white/15 px-3.5 py-1 rounded-full text-xs font-mono font-medium uppercase tracking-wider">
              <ShieldCheck size={14} />
              <span>Official Privacy Policy</span>
            </span>
            <h1 className="fluid-h1 text-white">{data.title}</h1>
            <div className="text-slate-300 text-xs sm:text-sm font-medium space-y-0.5 pt-1">
              <p className="font-semibold text-white text-center">{data.collegeName}</p>
              <p className="text-center">{data.trustName}</p>
              <p className="text-center">{data.location}</p>
            </div>
          </div>
        </section>
      ) : (
        <div className="border-b border-[#E5EAF1] pb-6 mb-6 text-center space-y-2">
          <h1 className="text-xl sm:text-2xl font-bold text-[#14213D] font-display">
            {data.title}
          </h1>
          <p className="text-xs text-[#475569] font-medium text-center">{data.collegeName}</p>
        </div>
      )}

      <div className={isModal ? "space-y-6" : "container-narrow py-10 sm:py-14 space-y-8"}>
        {/* Intro Section */}
        <div className="academic-card p-6 sm:p-8 space-y-3 bg-[#FFFFFF]">
          {data.intro.map((p, idx) => (
            <p key={idx} className="text-xs sm:text-sm text-[#475569] leading-relaxed text-left">
              {p}
            </p>
          ))}
        </div>

        {/* Contents Navigation */}
        {data.sections.length > 5 && (
          <details className="academic-card p-5 bg-[#FFFFFF]">
            <summary className="text-xs sm:text-sm font-bold text-[#14213D] uppercase tracking-wider cursor-pointer select-none font-display">
              Policy Contents ({data.sections.length} Sections)
            </summary>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#475569] border-t border-[#E5EAF1] pt-4">
              {data.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#privacy-sec-${section.id}`}
                    className="hover:text-[#3157D5] hover:underline font-medium block py-0.5"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        )}

        {/* Policy Sections */}
        <div className="space-y-5">
          {data.sections.map((section) => (
            <article
              id={`privacy-sec-${section.id}`}
              key={section.id}
              className="academic-card p-6 sm:p-7 space-y-3 scroll-mt-24"
            >
              <h2 className="text-base sm:text-lg font-bold text-[#14213D] font-display flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#3157D5] shrink-0" />
                <span>{section.title}</span>
              </h2>

              {section.content && (
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-medium text-left">
                  {section.content}
                </p>
              )}

              {section.paragraphs &&
                section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-xs sm:text-sm text-[#475569] leading-relaxed whitespace-pre-line text-left">
                    {p}
                  </p>
                ))}

              {section.subsections && (
                <div className="space-y-4 pt-2">
                  {section.subsections.map((sub, sIdx) => (
                    <div key={sIdx} className="p-4 bg-[#F7F9FC] rounded-[12px] border border-[#E5EAF1] space-y-2">
                      <h3 className="text-xs sm:text-sm font-bold text-[#14213D]">
                        {sub.heading}
                      </h3>
                      {sub.description && (
                        <p className="text-xs sm:text-sm text-[#475569] text-left">{sub.description}</p>
                      )}
                      {sub.bullets && (
                        <ul className="space-y-1 pl-5 list-disc text-xs sm:text-sm text-[#475569] leading-relaxed marker:text-[#3157D5]">
                          {sub.bullets.map((b, bIdx) => (
                            <li key={bIdx}>{b}</li>
                          ))}
                        </ul>
                      )}
                      {sub.note && (
                        <p className="text-xs text-[#68758A] italic pt-2 border-t border-[#E5EAF1] mt-2 text-left">
                          {sub.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {section.bullets && (
                <ul className="space-y-1.5 pl-5 list-disc text-xs sm:text-sm text-[#475569] leading-relaxed marker:text-[#3157D5]">
                  {section.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}

              {section.footer && (
                <p className="text-xs sm:text-sm text-[#202B3C] italic bg-[#F7F9FC] p-3.5 rounded-[10px] border-l-4 border-[#13B8A6] text-left">
                  {section.footer}
                </p>
              )}
            </article>
          ))}
        </div>

        {/* Footer Attribution */}
        <div className="pt-6 border-t border-[#E5EAF1] text-center text-xs text-[#68758A] font-medium space-y-1">
          <p className="text-center">© Sri Vidya Chetana Educational &amp; Charitable Trust (R.) | All Rights Reserved</p>
          <p className="text-center">Sri Vidya Chetana Degree College</p>
          <p className="text-center">Chintamani, Karnataka, India</p>
        </div>
      </div>
    </div>
  );
}
