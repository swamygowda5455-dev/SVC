import React from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Award,
  ArrowUp
} from "lucide-react";
import logo from "@/assets/Sri Vidhya Education logo final (quillbot.com).jpg";

export default function Footer({ branding, courses }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const phoneHref = `tel:${(branding?.phone || "+91 94481 23456").replace(/\s+/g, "")}`;

  return (
    <footer className="bg-[#14213D] text-slate-300 text-xs border-t border-white/10 pt-14 sm:pt-16 pb-8 relative">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-7 lg:px-10 space-y-10 sm:space-y-12">
        {/* Main Footer Sitemap Grid (4-Column Institutional Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 sm:pb-12 border-b border-white/10">
          {/* Column 1 (4/12): Brand & Institutional Intro */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <img
                src={logo}
                alt="Sri Vidya Chetana Logo"
                className="w-12 h-12 object-contain rounded-[10px] bg-white p-1 border border-white/20 shrink-0"
              />
              <div>
                <h4 className="text-white text-base sm:text-lg font-bold tracking-tight font-display leading-snug">
                  {branding.collegeName}
                </h4>
                <p className="text-[11px] text-[#13B8A6] font-medium mt-0.5">
                  {branding.tagline}
                </p>
              </div>
            </div>

            <p className="text-slate-300 text-xs leading-relaxed max-w-sm text-left">
              {branding.shortIntro}
            </p>

            {/* Accreditation Pill Tag */}
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/15 px-3.5 py-1.5 rounded-full text-slate-200 text-[11px] font-medium">
              <Award size={14} className="text-[#13B8A6] shrink-0" />
              <span>Affiliated to Bengaluru North University</span>
            </div>

            {/* Social media links */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={branding.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-[8px] bg-white/5 hover:bg-[#3157D5] text-slate-300 hover:text-white border border-white/10 flex items-center justify-center transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href={branding.socials.twitter}
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="w-9 h-9 rounded-[8px] bg-white/5 hover:bg-[#3157D5] text-slate-300 hover:text-white border border-white/10 flex items-center justify-center transition-colors"
              >
                <Twitter size={16} />
              </a>
              <a
                href={branding.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-[8px] bg-white/5 hover:bg-[#3157D5] text-slate-300 hover:text-white border border-white/10 flex items-center justify-center transition-colors"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={branding.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-[8px] bg-white/5 hover:bg-[#3157D5] text-slate-300 hover:text-white border border-white/10 flex items-center justify-center transition-colors"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Column 2 (2/12): Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="text-white text-xs font-semibold uppercase tracking-wider font-display pb-2 border-b border-white/10">
              Quick Links
            </h5>
            <ul className="space-y-2.5 text-xs text-slate-300 font-normal">
              <li>
                <Link to="/about" className="hover:text-white transition-colors inline-block">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white transition-colors inline-block">
                  Degree Courses
                </Link>
              </li>
              <li>
                <Link to="/competitive-exams" className="hover:text-white transition-colors inline-block">
                  Competitive Exams
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="hover:text-white transition-colors inline-block">
                  Admissions 2026-27
                </Link>
              </li>
              <li>
                <Link to="/recent-news" className="hover:text-white transition-colors inline-block">
                  Recent News
                </Link>
              </li>
              <li>
                <Link to="/job-updates" className="hover:text-white transition-colors inline-block">
                  Job Recruitment Alerts
                </Link>
              </li>
              <li>
                <Link to="/downloads" className="hover:text-white transition-colors inline-block">
                  Downloads
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors inline-block">
                  Campus Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors inline-block">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-white transition-colors inline-block">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors inline-block">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="hover:text-white transition-colors inline-block">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 (3/12): Academic Programs */}
          <div className="lg:col-span-3 space-y-4">
            <h5 className="text-white text-xs font-semibold uppercase tracking-wider font-display pb-2 border-b border-white/10">
              Academic Offerings
            </h5>
            <ul className="space-y-2.5 text-xs text-slate-300 font-normal">
              {courses.slice(0, 5).map((c) => (
                <li key={c.id}>
                  <Link
                    to={`/courses/${c.slug || c.id}`}
                    className="hover:text-white transition-colors block truncate max-w-[260px]"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 (3/12): Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h5 className="text-white text-xs font-semibold uppercase tracking-wider font-display pb-2 border-b border-white/10">
              Contact Us
            </h5>
            <ul className="space-y-3.5 text-xs text-slate-300 font-normal">
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-[8px] bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={15} className="text-[#13B8A6]" />
                </span>
                <span className="leading-relaxed">{branding.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-[8px] bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Phone size={15} className="text-[#13B8A6]" />
                </span>
                <a href={phoneHref} className="hover:text-white transition-colors">
                  {branding.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-[8px] bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Mail size={15} className="text-[#13B8A6]" />
                </span>
                <a href={`mailto:${branding.email}`} className="hover:text-white transition-colors truncate">
                  {branding.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Copyright & Links */}
        <div className="pt-2 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-[11px] font-medium">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} {branding.collegeName}. All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-5 gap-y-2">
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/refund-policy" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
            <Link to="/about" className="hover:text-white transition-colors">
              Rules &amp; Regulations
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Academic Help Desk
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              className="px-3 py-1.5 rounded-[8px] bg-white/5 hover:bg-[#3157D5] text-slate-200 hover:text-white border border-white/15 transition-colors cursor-pointer inline-flex items-center gap-1 text-[11px] font-semibold"
              title="Back to Top"
            >
              <span>Top</span>
              <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
