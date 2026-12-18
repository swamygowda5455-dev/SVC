import React from "react";
import { PRIVACY_POLICY_DATA } from "../privacypolicy.js";
import { ShieldCheck } from "lucide-react";
import SEO from "./SEO.jsx";

export default function PrivacyPolicy({ isModal = false }) {
  const data = PRIVACY_POLICY_DATA;

  return (
    <div className={isModal ? "p-4 sm:p-6 text-slate-800" : "bg-slate-50 min-h-screen text-slate-800"}>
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
        <section className="bg-[#0B192C] text-white border-b border-amber-400/20 py-14 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
            <span className="inline-flex items-center gap-1.5 bg-amber-400/10 text-[#FBBF24] border border-amber-400/30 px-4 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider">
              <ShieldCheck size={14} />
              <span>Official Privacy Policy</span>
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
              {data.title}
            </h1>
            <div className="text-slate-300 text-xs sm:text-sm font-medium space-y-0.5 pt-1">
              <p className="font-bold text-[#FBBF24] text-center">{data.collegeName}</p>
              <p className="text-center">{data.trustName}</p>
              <p className="text-center">{data.location}</p>
            </div>
            <div className="w-16 h-1 bg-[#FBBF24] mx-auto rounded-full pt-0.5" />
          </div>
        </section>
      ) : (
        <div className="border-b border-slate-200 pb-6 mb-6 text-center space-y-2">
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#1E3A8A] font-display">
            {data.title}
          </h1>
          <p className="text-xs text-slate-600 font-semibold text-center">{data.collegeName}</p>
        </div>
      )}

      <div className={isModal ? "space-y-6" : "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8"}>
        {/* Intro Section */}
        <div className="academic-card p-6 sm:p-8 space-y-3 bg-white">
          {data.intro.map((p, idx) => (
            <p key={idx} className="text-xs sm:text-sm text-slate-700 leading-relaxed text-left">
              {p}
            </p>
          ))}
        </div>

        {/* Contents Navigation */}
        {data.sections.length > 5 && (
          <details className="academic-card p-5 bg-white">
            <summary className="text-xs sm:text-sm font-extrabold text-[#1E3A8A] uppercase tracking-wider cursor-pointer select-none">
              Policy Contents ({data.sections.length} Sections)
            </summary>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 border-t border-slate-100 pt-4">
              {data.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#privacy-sec-${section.id}`}
                    className="hover:text-[#1E3A8A] hover:underline font-medium block py-0.5"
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
              <h2 className="text-base sm:text-lg font-extrabold text-[#1E3A8A] font-display flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#F59E0B] shrink-0" />
                <span>{section.title}</span>
              </h2>

              {section.content && (
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium text-left">
                  {section.content}
                </p>
              )}

              {section.paragraphs &&
                section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line text-left">
                    {p}
                  </p>
                ))}

              {section.subsections && (
                <div className="space-y-4 pt-2">
                  {section.subsections.map((sub, sIdx) => (
                    <div key={sIdx} className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
                      <h3 className="text-xs sm:text-sm font-bold text-[#1E3A8A]">
                        {sub.heading}
                      </h3>
                      {sub.description && (
                        <p className="text-xs sm:text-sm text-slate-600 text-left">{sub.description}</p>
                      )}
                      {sub.bullets && (
                        <ul className="space-y-1 pl-5 list-disc text-xs sm:text-sm text-slate-700 leading-relaxed marker:text-[#1E3A8A]">
                          {sub.bullets.map((b, bIdx) => (
                            <li key={bIdx}>{b}</li>
                          ))}
                        </ul>
                      )}
                      {sub.note && (
                        <p className="text-xs text-slate-500 italic pt-2 border-t border-slate-200 mt-2 text-left">
                          {sub.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {section.bullets && (
                <ul className="space-y-1.5 pl-5 list-disc text-xs sm:text-sm text-slate-700 leading-relaxed marker:text-[#F59E0B]">
                  {section.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}

              {section.footer && (
                <p className="text-xs sm:text-sm text-slate-700 italic bg-amber-50/60 p-3.5 rounded-xl border-l-4 border-[#F59E0B] text-left">
                  {section.footer}
                </p>
              )}
            </article>
          ))}
        </div>

        {/* Footer Attribution */}
        <div className="pt-6 border-t border-slate-200 text-center text-xs text-slate-500 font-semibold space-y-1">
          <p className="text-center">© Sri Vidya Chetana Educational &amp; Charitable Trust (R.) | All Rights Reserved</p>
          <p className="text-center">Sri Vidya Chetana Degree College</p>
          <p className="text-center">Chintamani, Karnataka, India</p>
        </div>
      </div>
    </div>
  );
}
