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
      setIsScrolled(window.scrollY > 16);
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
    <header className="sticky top-0 z-50 w-full">
      {/* ========================================================================= */}
      {/* 1. MAIN BRAND HEADER BAR                                                  */}
      {/* ========================================================================= */}
      <div className="bg-[#1E3A8A] text-white border-b border-white/10 py-2.5 sm:py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 sm:gap-6">

          {/* Logo & College Title + Affiliation Info */}
          <Link to="/" className="flex items-center gap-3 sm:gap-3.5 group min-w-0">
            <img
              src={logo}
              alt={branding?.collegeName || "Sri Vidya Chetana Degree College"}
              className="w-11 h-11 sm:w-13 sm:h-13 object-contain rounded-xl bg-white p-1 border border-amber-400/50 shadow-sm transition-transform duration-200 group-hover:scale-[1.03] shrink-0"
            />
            <div className="min-w-0">
              <span className="block text-sm sm:text-base md:text-lg lg:text-xl font-extrabold text-white tracking-tight leading-tight font-display uppercase group-hover:text-amber-300 transition-colors truncate sm:whitespace-normal">
                {branding?.collegeName || "Sri Vidya Chetana Degree College"}
              </span>
              <p className="text-[10px] sm:text-[11px] md:text-xs text-amber-300/95 font-medium tracking-wide mt-0.5 leading-snug line-clamp-2 sm:line-clamp-none">
                Affiliated to Bengaluru North University | Degree Integrated with Civil Service Exam Preparation &amp; Skill Development
              </p>
            </div>
          </Link>

          {/* Right Header Controls: Contact Info, Register/Login & Mobile Toggle */}
          <div className="flex items-center gap-3 lg:gap-4 shrink-0">

            {/* Desktop Quick Contact Links */}
            <div className="hidden xl:flex flex-col justify-center gap-1 text-xs font-medium pr-4 border-r border-white/15">
              <a
                href={`mailto:${emailAddress}`}
                className="flex items-center gap-2 text-slate-100 hover:text-amber-300 transition-colors"
              >
                <Mail size={13} className="text-amber-400 shrink-0" />
                <span className="max-w-[220px] truncate">{emailAddress}</span>
              </a>
              <a
                href={phoneHref}
                className="flex items-center gap-2 text-slate-100 hover:text-amber-300 transition-colors"
              >
                <Phone size={13} className="text-amber-400 shrink-0" />
                <span>{branding?.phone || "+91 94481 23456"}</span>
              </a>
            </div>

            {/* Register & Login Buttons */}
            <div className="hidden sm:flex items-center gap-2">
              <Link
                to="/admissions"
                className="inline-flex items-center justify-center bg-[#FBBF24] hover:bg-amber-300 text-[#0B192C] font-bold px-3.5 py-2 rounded-lg shadow-xs transition-colors text-xs uppercase tracking-wider cursor-pointer min-h-[36px]"
              >
                Register
              </Link>
              <Link
                to="/admissions"
                className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white font-semibold px-3.5 py-2 rounded-lg border border-white/25 transition-colors text-xs uppercase tracking-wider cursor-pointer min-h-[36px]"
              >
                Login
              </Link>
            </div>

            {/* Mobile / Tablet Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden px-3 py-2 min-h-[42px] text-[#0B192C] font-bold rounded-xl bg-[#FBBF24] hover:bg-amber-300 transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm active:scale-95"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              <span className="text-xs uppercase font-extrabold tracking-wider">
                {mobileMenuOpen ? "Close" : "Menu"}
              </span>
            </button>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. STICKY DESKTOP NAVIGATION MENU BAR                                     */}
      {/* ========================================================================= */}
      <nav
        aria-label="Main Navigation"
        className={`hidden lg:block w-full bg-[#0B192C] text-white border-b border-amber-400/20 transition-shadow duration-200 ${
          isScrolled ? "shadow-lg" : "shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 py-2">

            {/* Standard Nav Items */}
            <div className="flex items-center gap-0.5 xl:gap-1 min-w-0">
              {navItems.filter(item => !item.isCTA).map((item) => {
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
                      className={`flex items-center gap-1 px-2.5 xl:px-3 py-2 rounded-lg text-xs xl:text-[13px] font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        active
                          ? "bg-[#FBBF24] text-[#0B192C] font-bold shadow-xs"
                          : "text-slate-100 hover:bg-white/10 hover:text-amber-300"
                      }`}
                    >
                      <span>{item.label}</span>
                      {hasDropdown && (
                        <ChevronDown
                          size={14}
                          className={`transition-transform duration-150 ${
                            isOpen ? "rotate-180" : ""
                          } ${active ? "text-[#0B192C]" : "text-slate-300"}`}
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
                            className="absolute top-full left-0 mt-1.5 w-64 bg-[#0B192C] border border-slate-700/80 rounded-xl shadow-xl py-2 z-50"
                          >
                            <div className="px-3.5 py-1.5 border-b border-white/10 mb-1">
                              <p className="text-[10px] uppercase font-bold tracking-wider text-amber-400">
                                {item.label} Options
                              </p>
                            </div>
                            {item.dropdown.map((sub) => (
                              <Link
                                key={sub.label}
                                to={sub.path}
                                onClick={() => setActiveDropdown(null)}
                                className="group flex items-center justify-between px-3.5 py-2 text-xs font-medium text-slate-200 hover:text-amber-300 hover:bg-white/10 rounded-lg mx-1.5 transition-colors"
                              >
                                <span>{sub.label}</span>
                                <ArrowRight
                                  size={12}
                                  className="opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 text-amber-400 shrink-0"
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

            {/* Right Corner CTA Button */}
            {navItems.filter(item => item.isCTA).map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs xl:text-[13px] font-bold bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B192C] shadow-xs transition-colors whitespace-nowrap shrink-0 ml-auto"
              >
                <GraduationCap size={15} className="shrink-0" />
                <span>{item.label}</span>
              </Link>
            ))}

          </div>
        </div>
      </nav>

      {/* ========================================================================= */}
      {/* 3. RESPONSIVE MOBILE / TABLET MENU DRAWER (< lg)                           */}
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
              className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs lg:hidden z-40"
            />

            {/* Slide-Down Navigation Panel */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="fixed top-0 left-0 right-0 max-h-[90vh] bg-[#0B192C] text-white shadow-2xl border-b border-amber-400/30 z-50 overflow-y-auto lg:hidden flex flex-col"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
            >
              {/* Drawer Top Bar */}
              <div className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between sticky top-0 bg-[#0B192C] z-10">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={logo}
                    alt={branding?.collegeName || "Sri Vidya Chetana Degree College"}
                    className="w-10 h-10 rounded-xl bg-white p-1 border border-amber-400/40 shrink-0"
                  />
                  <div className="min-w-0">
                    <h2 className="text-xs font-extrabold uppercase text-white leading-tight truncate">
                      {branding?.collegeName || "Sri Vidya Chetana"}
                    </h2>
                    <p className="text-[10px] text-amber-300 font-semibold uppercase tracking-wider mt-0.5">
                      Bengaluru North University
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 transition-colors"
                  aria-label="Close Menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer Navigation Links */}
              <div className="p-4 space-y-2 flex-1">
                {navItems.map((item) => {
                  const IconComp = item.icon;
                  const active = isNavActive(item);
                  const hasDropdown = Boolean(item.dropdown);
                  const isSubOpen = expandedSubmenu === item.label;

                  if (item.isCTA) {
                    return (
                      <div key={item.label} className="rounded-xl overflow-hidden bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B192C] shadow-sm transition-colors">
                        <Link
                          to={item.path}
                          className="flex items-center gap-3 px-3.5 py-3 min-h-[44px] text-xs font-extrabold text-[#0B192C] uppercase tracking-wide"
                        >
                          <IconComp size={18} className="text-[#0B192C] shrink-0" />
                          <span>{item.label}</span>
                        </Link>
                      </div>
                    );
                  }

                  return (
                    <div key={item.label} className="rounded-xl overflow-hidden bg-white/5 border border-white/10">
                      <div className="flex items-center justify-between">
                        <Link
                          to={item.path}
                          className={`flex items-center gap-3 flex-1 px-3.5 py-3 min-h-[44px] text-xs font-semibold transition-colors ${
                            active
                              ? "bg-[#FBBF24] text-[#0B192C] font-bold"
                              : "text-slate-100 hover:bg-white/10"
                          }`}
                        >
                          <IconComp size={17} className={active ? "text-[#0B192C]" : "text-amber-400"} />
                          <span>{item.label}</span>
                        </Link>

                        {hasDropdown && (
                          <button
                            type="button"
                            onClick={() => setExpandedSubmenu(isSubOpen ? null : item.label)}
                            className="px-3.5 py-3 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-300 hover:text-amber-300 border-l border-white/10"
                            aria-label={`Toggle ${item.label} Submenu`}
                            aria-expanded={isSubOpen}
                          >
                            <ChevronDown
                              size={18}
                              className={`transition-transform duration-150 ${isSubOpen ? "rotate-180 text-amber-400" : ""}`}
                            />
                          </button>
                        )}
                      </div>

                      {/* Accordion Submenu Links */}
                      {hasDropdown && isSubOpen && (
                        <div className="pl-9 pr-3 py-2 space-y-1 bg-black/25 border-t border-white/10">
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.label}
                              to={sub.path}
                              className="block py-2 px-3 rounded-lg text-xs font-medium text-slate-300 hover:text-amber-300 hover:bg-white/10 transition-colors"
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
              <div className="p-4 border-t border-white/10 bg-[#07111F] space-y-3">
                <div className="grid grid-cols-2 gap-2.5 sm:hidden">
                  <Link
                    to="/admissions"
                    className="flex items-center justify-center bg-[#FBBF24] hover:bg-amber-300 text-[#0B192C] font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider min-h-[42px]"
                  >
                    Register
                  </Link>
                  <Link
                    to="/admissions"
                    className="flex items-center justify-center bg-white/10 hover:bg-white/20 text-white font-semibold py-2.5 rounded-xl border border-white/20 text-xs uppercase tracking-wider min-h-[42px]"
                  >
                    Login
                  </Link>
                </div>

                <Link
                  to="/admissions"
                  className="w-full bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B192C] font-bold p-3 rounded-xl flex items-center justify-center gap-2 text-xs uppercase tracking-wider shadow-sm min-h-[44px] transition-colors"
                >
                  <GraduationCap size={18} />
                  <span>Apply for Admissions</span>
                </Link>

                <div className="flex items-center justify-around pt-1 text-xs text-slate-300">
                  <a href={phoneHref} className="flex items-center gap-1.5 hover:text-amber-300 transition-colors py-1">
                    <Phone size={13} className="text-amber-400" />
                    <span>Call Us</span>
                  </a>
                  <span className="text-slate-600">|</span>
                  <a href={`mailto:${emailAddress}`} className="flex items-center gap-1.5 hover:text-amber-300 transition-colors py-1">
                    <Mail size={13} className="text-amber-400" />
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
