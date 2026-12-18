import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Info,
  BookOpen,
  Target,
  GraduationCap,
  Megaphone,
  Briefcase,
  Download,
  Image,
  PhoneCall,
  Menu,
  X,
  ChevronDown,
  Phone,
  Mail,
  ArrowRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import logo from "@/assets/Sri Vidhya Education logo final (quillbot.com).jpg";

export default function Header({ branding }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedSubmenu, setExpandedSubmenu] = useState(null);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownTimeoutRef = useRef(null);
  const location = useLocation();

  const navItems = [
    { label: "Home", shortLabel: "Home", icon: Home, path: "/" },
    { label: "About Us", shortLabel: "About", icon: Info, path: "/about" },
    {
      label: "Courses",
      shortLabel: "Courses",
      icon: BookOpen,
      path: "/courses",
      dropdown: [
        { label: "All Programs Overview", path: "/courses" },
        { label: "Bachelor of Arts (B.A.)", path: "/courses/ba" },
        { label: "Bachelor of Commerce (B.Com.)", path: "/courses/bcom" },
        { label: "Bachelor of Science (B.Sc.)", path: "/courses/bsc" },
        { label: "Bachelor of Business Admin (BBA)", path: "/courses/bba" },
        { label: "Bachelor of Computer App (BCA)", path: "/courses/bca" },
        { label: "Abyasa NCERT Batch (1-Year)", path: "/courses/abyasa-ncert" },
        { label: "Gurukul Sankalpa (3-Year)", path: "/courses/gurukul-sankalpa" }
      ]
    },
    {
      label: "Competitive Exams",
      shortLabel: "Exams",
      icon: Target,
      path: "/competitive-exams",
      dropdown: [
        { label: "All Coaching Streams", path: "/competitive-exams" },
        { label: "UPSC & KPSC Civil Services", path: "/competitive-exams" },
        { label: "Banking & SSC Recruitment", path: "/competitive-exams" },
        { label: "Railway Recruitment Board", path: "/competitive-exams" },
        { label: "Chartered Accountancy (CA)", path: "/competitive-exams" },
        { label: "Abyasa 1-Yr NCERT Batch", path: "/courses/abyasa-ncert" },
        { label: "Gurukul Sankalpa 3-Yr Batch", path: "/courses/gurukul-sankalpa" }
      ]
    },
    { label: "Admission Open – Apply Now", shortLabel: "Apply", icon: GraduationCap, path: "/admissions", isCTA: true },
    {
      label: "Recent News",
      shortLabel: "News",
      icon: Megaphone,
      path: "/recent-news"
    },
    {
      label: "Job Updates",
      shortLabel: "Jobs",
      icon: Briefcase,
      path: "/job-updates"
    },
    { label: "Downloads", shortLabel: "Downloads", icon: Download, path: "/downloads" },
    { label: "Gallery", shortLabel: "Gallery", icon: Image, path: "/gallery" },
    { label: "Contact Us", shortLabel: "Contact", icon: PhoneCall, path: "/contact" }
  ];

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setExpandedSubmenu(null);
    setActiveDropdown(null);
  }, [location.pathname]);

  // Close menus on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setActiveDropdown(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [mobileMenuOpen]);

  // Track scroll position for subtle header elevation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = (label) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const isNavActive = (item) => {
    if (item.path === "/") return location.pathname === "/";
    if (item.path === "/courses") return location.pathname.startsWith("/courses");
    return location.pathname === item.path;
  };

  const phoneHref = `tel:${(branding?.phone || "+91 94481 23456").replace(/\s+/g, "")}`;
  const emailAddress = branding?.email || "admissions@srividyachetana.edu.in";

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-[#FFFFFF] transition-shadow duration-200 ${
        isScrolled ? "shadow-[0_4px_20px_rgba(20,33,61,0.08)]" : ""
      }`}
    >
      {/* ========================================================================= */}
      {/* 1. TOP INSTITUTIONAL BRAND BAR (Soft Cloud / White)                       */}
      {/* ========================================================================= */}
      <div className="bg-[#F7F9FC] text-[#14213D] border-b border-[#E5EAF1] py-2.5 sm:py-3 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-3 sm:gap-6">
          {/* Logo & College Title + Affiliation Info */}
          <Link to="/" className="flex items-center gap-3 sm:gap-3.5 group min-w-0">
            <img
              src={logo}
              alt={branding?.collegeName || "Sri Vidya Chetana Degree College"}
              className="w-11 h-11 sm:w-12 sm:h-12 object-contain rounded-[10px] bg-white p-1 border border-[#E5EAF1] shadow-2xs transition-transform duration-200 group-hover:scale-[1.03] shrink-0"
            />
            <div className="min-w-0">
              <span className="block text-sm sm:text-base md:text-lg lg:text-xl font-extrabold text-[#14213D] tracking-tight leading-tight font-display group-hover:text-[#3157D5] transition-colors truncate sm:whitespace-normal">
                {branding?.collegeName || "Sri Vidya Chetana Degree College"}
              </span>
              <p className="text-[11px] sm:text-xs text-[#475569] font-medium mt-0.5 leading-snug line-clamp-2 sm:line-clamp-none">
                Affiliated to Bengaluru North University | Degree Integrated with Civil Service Exam Preparation &amp; Skill Development
              </p>
            </div>
          </Link>

          {/* Right Header Controls: Contact Info, Register/Login & Mobile Toggle */}
          <div className="flex items-center gap-3 lg:gap-4 shrink-0">
            {/* Desktop Quick Contact Links */}
            <div className="hidden xl:flex flex-col justify-center gap-1 text-xs font-medium pr-4 border-r border-[#CBD5E1]">
              <a
                href={`mailto:${emailAddress}`}
                className="flex items-center gap-2 text-[#475569] hover:text-[#3157D5] transition-colors"
              >
                <Mail size={14} className="text-[#3157D5] shrink-0" />
                <span className="max-w-[220px] truncate">{emailAddress}</span>
              </a>
              <a
                href={phoneHref}
                className="flex items-center gap-2 text-[#475569] hover:text-[#3157D5] transition-colors"
              >
                <Phone size={14} className="text-[#3157D5] shrink-0" />
                <span>{branding?.phone || "+91 94481 23456"}</span>
              </a>
            </div>

            {/* Register & Login Buttons (Destinations preserved) */}
            <div className="hidden sm:flex items-center gap-2">
              <Link
                to="/admissions"
                className="inline-flex items-center justify-center bg-[#FFFFFF] hover:bg-[#F1F5F9] text-[#3157D5] font-semibold px-3.5 py-2 rounded-[10px] border border-[#3157D5] transition-colors text-xs cursor-pointer min-h-[38px]"
              >
                Register
              </Link>
              <Link
                to="/admissions"
                className="inline-flex items-center justify-center bg-[#F1F5F9] hover:bg-[#E5EAF1] text-[#14213D] font-semibold px-3.5 py-2 rounded-[10px] border border-[#E5EAF1] transition-colors text-xs cursor-pointer min-h-[38px]"
              >
                Login
              </Link>
            </div>

            {/* Mobile / Tablet Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden px-3.5 py-2 min-h-[44px] text-white font-semibold rounded-[10px] bg-[#3157D5] hover:bg-[#2546B8] transition-colors cursor-pointer flex items-center gap-1.5 shadow-2xs"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              <span className="text-xs font-semibold tracking-wide">
                {mobileMenuOpen ? "Close" : "Menu"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. DESKTOP NAVIGATION BAR (White Surface, Midnight Ink Text, Cobalt Active)*/}
      {/* ========================================================================= */}
      <nav
        aria-label="Main Navigation"
        className="hidden lg:block w-full bg-[#FFFFFF] text-[#14213D] border-b border-[#E5EAF1]"
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between gap-2 py-2">
            {/* Standard Nav Items */}
            <div className="flex items-center gap-0.5 xl:gap-1 min-w-0">
              {navItems
                .filter((item) => !item.isCTA)
                .map((item) => {
                  const active = isNavActive(item);
                  const hasDropdown = Boolean(item.dropdown);
                  const isOpen = activeDropdown === item.label;

                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={() => hasDropdown && handleMouseEnter(item.label)}
                      onMouseLeave={() => hasDropdown && handleMouseLeave()}
                    >
                      <Link
                        to={item.path}
                        aria-haspopup={hasDropdown ? "true" : undefined}
                        aria-expanded={hasDropdown ? isOpen : undefined}
                        className={`flex items-center gap-1 px-2.5 xl:px-3 py-2 rounded-[8px] text-xs xl:text-[13px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                          active
                            ? "bg-[#3157D5] text-white font-semibold"
                            : "text-[#14213D] hover:bg-[#F1F5F9] hover:text-[#3157D5]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {hasDropdown && (
                          <ChevronDown
                            size={14}
                            className={`transition-transform duration-150 ${
                              isOpen ? "rotate-180" : ""
                            } ${active ? "text-white" : "text-[#68758A]"}`}
                          />
                        )}
                      </Link>

                      {/* Floating Desktop Submenu Dropdown */}
                      {hasDropdown && (
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 4 }}
                              transition={{ duration: 0.15, ease: "easeOut" }}
                              className="absolute top-full left-0 mt-1.5 w-64 bg-[#FFFFFF] border border-[#E5EAF1] rounded-[12px] shadow-[0_12px_32px_rgba(20,33,61,0.12)] py-2 z-50"
                            >
                              <div className="px-3.5 py-1.5 border-b border-[#E5EAF1] mb-1">
                                <p className="text-[11px] uppercase font-semibold tracking-wider text-[#68758A] font-mono">
                                  {item.label}
                                </p>
                              </div>
                              {item.dropdown.map((sub) => (
                                <Link
                                  key={sub.label}
                                  to={sub.path}
                                  onClick={() => setActiveDropdown(null)}
                                  className="group flex items-center justify-between px-3.5 py-2 text-xs font-medium text-[#202B3C] hover:text-[#3157D5] hover:bg-[#F7F9FC] rounded-[8px] mx-1.5 transition-colors"
                                >
                                  <span>{sub.label}</span>
                                  <ArrowRight
                                    size={13}
                                    className="opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 text-[#3157D5] shrink-0"
                                  />
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      )}
                    </div>
                  );
                })}
            </div>

            {/* Right Corner Admissions CTA */}
            {navItems
              .filter((item) => item.isCTA)
              .map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-xs xl:text-[13px] font-semibold bg-[#3157D5] hover:bg-[#2546B8] text-white transition-colors whitespace-nowrap shrink-0 ml-auto"
                >
                  <GraduationCap size={16} className="shrink-0" />
                  <span>{item.label}</span>
                </Link>
              ))}
          </div>
        </div>
      </nav>

      {/* ========================================================================= */}
      {/* 3. RESPONSIVE MOBILE / TABLET MENU DRAWER (< lg)                          */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#14213D]/50 backdrop-blur-xs lg:hidden z-40"
            />

            {/* Slide-Down Navigation Panel */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="fixed top-0 left-0 right-0 max-h-[90vh] bg-[#FFFFFF] text-[#14213D] shadow-2xl border-b border-[#E5EAF1] z-50 overflow-y-auto lg:hidden flex flex-col"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
            >
              {/* Drawer Top Bar */}
              <div className="px-4 py-3.5 border-b border-[#E5EAF1] flex items-center justify-between sticky top-0 bg-[#F7F9FC] z-10">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={logo}
                    alt={branding?.collegeName || "Sri Vidya Chetana Degree College"}
                    className="w-10 h-10 rounded-[10px] bg-white p-1 border border-[#E5EAF1] shrink-0"
                  />
                  <div className="min-w-0">
                    <h2 className="text-xs font-extrabold text-[#14213D] leading-tight truncate font-display">
                      {branding?.collegeName || "Sri Vidya Chetana"}
                    </h2>
                    <p className="text-[11px] text-[#475569] font-medium mt-0.5">
                      Bengaluru North University
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[10px] text-[#475569] hover:text-[#14213D] bg-white border border-[#E5EAF1] transition-colors"
                  aria-label="Close Menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer Navigation Links */}
              <div className="p-4 space-y-2 flex-1 bg-[#FFFFFF]">
                {navItems.map((item) => {
                  const IconComp = item.icon;
                  const active = isNavActive(item);
                  const hasDropdown = Boolean(item.dropdown);
                  const isSubOpen = expandedSubmenu === item.label;

                  if (item.isCTA) {
                    return (
                      <div
                        key={item.label}
                        className="rounded-[10px] overflow-hidden bg-[#3157D5] hover:bg-[#2546B8] text-white transition-colors"
                      >
                        <Link
                          to={item.path}
                          className="flex items-center gap-3 px-3.5 py-3 min-h-[44px] text-xs font-semibold text-white"
                        >
                          <IconComp size={18} className="text-white shrink-0" />
                          <span>{item.label}</span>
                        </Link>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={item.label}
                      className="rounded-[10px] overflow-hidden bg-[#F7F9FC] border border-[#E5EAF1]"
                    >
                      <div className="flex items-center justify-between">
                        <Link
                          to={item.path}
                          className={`flex items-center gap-3 flex-1 px-3.5 py-3 min-h-[44px] text-xs font-semibold transition-colors ${
                            active
                              ? "bg-[#3157D5] text-white"
                              : "text-[#14213D] hover:bg-[#F1F5F9]"
                          }`}
                        >
                          <IconComp
                            size={17}
                            className={active ? "text-white" : "text-[#3157D5]"}
                          />
                          <span>{item.label}</span>
                        </Link>

                        {hasDropdown && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedSubmenu(isSubOpen ? null : item.label)
                            }
                            className="px-3.5 py-3 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#475569] hover:text-[#3157D5] border-l border-[#E5EAF1]"
                            aria-label={`Toggle ${item.label} Submenu`}
                            aria-expanded={isSubOpen}
                          >
                            <ChevronDown
                              size={18}
                              className={`transition-transform duration-150 ${
                                isSubOpen ? "rotate-180 text-[#3157D5]" : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      {/* Accordion Submenu Links */}
                      {hasDropdown && isSubOpen && (
                        <div className="pl-9 pr-3 py-2 space-y-1 bg-white border-t border-[#E5EAF1]">
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.label}
                              to={sub.path}
                              className="block py-2 px-3 rounded-[8px] text-xs font-medium text-[#475569] hover:text-[#3157D5] hover:bg-[#F7F9FC] transition-colors"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Drawer Bottom Quick Actions & Contact */}
              <div className="p-4 border-t border-[#E5EAF1] bg-[#F7F9FC] space-y-3">
                <div className="grid grid-cols-2 gap-2.5 sm:hidden">
                  <Link
                    to="/admissions"
                    className="flex items-center justify-center bg-white hover:bg-[#F1F5F9] text-[#3157D5] border border-[#3157D5] font-semibold py-2.5 rounded-[10px] text-xs min-h-[42px]"
                  >
                    Register
                  </Link>
                  <Link
                    to="/admissions"
                    className="flex items-center justify-center bg-white hover:bg-[#F1F5F9] text-[#14213D] border border-[#CBD5E1] font-semibold py-2.5 rounded-[10px] text-xs min-h-[42px]"
                  >
                    Login
                  </Link>
                </div>

                <Link
                  to="/admissions"
                  className="w-full bg-[#3157D5] hover:bg-[#2546B8] text-white font-semibold p-3 rounded-[10px] flex items-center justify-center gap-2 text-xs min-h-[44px] transition-colors"
                >
                  <GraduationCap size={18} />
                  <span>Apply for Admissions</span>
                </Link>

                <div className="flex items-center justify-around pt-1 text-xs text-[#475569]">
                  <a
                    href={phoneHref}
                    className="flex items-center gap-1.5 hover:text-[#3157D5] transition-colors py-1 font-medium"
                  >
                    <Phone size={14} className="text-[#3157D5]" />
                    <span>Call Us</span>
                  </a>
                  <span className="text-[#CBD5E1]">|</span>
                  <a
                    href={`mailto:${emailAddress}`}
                    className="flex items-center gap-1.5 hover:text-[#3157D5] transition-colors py-1 font-medium"
                  >
                    <Mail size={14} className="text-[#3157D5]" />
                    <span>Email Us</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
