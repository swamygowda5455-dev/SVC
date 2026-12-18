import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import TrishulModel from "./TrishulModel.jsx";
import Contact from "./Contact.jsx";
import {
  ArrowRight,
  GraduationCap,
  Quote,
  ChevronLeft,
  ChevronRight,
  Target,
  BookOpen,
  Award,
  Users,
  Laptop,
  Zap,
  TrendingUp,
  Building2,
  HeartHandshake
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Hero({ branding, admissions, courses }) {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const collegeImages = [
    {
      id: "bg-1",
      url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80",
      title: "Sri Vidya Chetana Degree College Campus"
    },
    {
      id: "bg-2",
      url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80",
      title: "Academic Excellence & Library Wing"
    },
    {
      id: "bg-3",
      url: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=80",
      title: "Modern University Architecture & Infrastructure"
    }
  ];

  const whyChooseItems = [
    {
      title: "Academic Excellence",
      desc: "Quality education with experienced faculty and student-focused learning.",
      icon: BookOpen
    },
    {
      title: "Integrated Competitive Exam Preparation",
      desc: "Prepare for IAS, KAS, Banking, SSC, CA and other Government examinations while completing your degree.",
      icon: Target
    },
    {
      title: "Industry Skill Development",
      desc: "Enhance employability through effective communication, English language proficiency, leadership development, digital literacy, aptitude training, and essential workplace skills.",
      icon: Zap
    },
    {
      title: "Personal Mentorship",
      desc: "Individual guidance for academics, career planning, and competitive examinations.",
      icon: Users
    },
    {
      title: "Modern Learning Environment",
      desc: "Smart classrooms, digital resources, and technology-enabled learning.",
      icon: Laptop
    },
    {
      title: "Career Guidance & Placement Support",
      desc: "Internships, placement assistance, higher education guidance, and entrepreneurship support.",
      icon: TrendingUp
    },
    {
      title: "Scholarships & Financial Assistance",
      desc: "Merit-based scholarships and flexible fee payment options.",
      icon: Award
    },
    {
      title: "Holistic Student Development",
      desc: "Sports, cultural activities, leadership programmes, NSS, NCC, and community engagement.",
      icon: HeartHandshake
    }
  ];

  const courseShowcase = [
    {
      slug: "ba",
      badge: "Undergraduate Degree",
      badgeClass: "bg-blue-50 text-[#1E3A8A] border-blue-200",
      title: "Bachelor of Arts (B.A.)",
      specializations: "Economics • Political Science • Journalism & Mass Communication"
    },
    {
      slug: "bcom",
      badge: "Commerce & Finance",
      badgeClass: "bg-amber-50 text-amber-900 border-amber-200",
      title: "Bachelor of Commerce (B.Com.)",
      specializations: "Accounting • Finance • Taxation • Business Studies"
    },
    {
      slug: "bsc",
      badge: "Science Stream",
      badgeClass: "bg-emerald-50 text-emerald-900 border-emerald-200",
      title: "Bachelor of Science (B.Sc.)",
      specializations: "Physics • Mathematics • Computer Science"
    },
    {
      slug: "bba",
      badge: "Business & Leadership",
      badgeClass: "bg-purple-50 text-purple-900 border-purple-200",
      title: "Bachelor of Business Administration (BBA)",
      specializations: "Business Management • Marketing • Entrepreneurship"
    },
    {
      slug: "bca",
      badge: "Computer Technology",
      badgeClass: "bg-indigo-50 text-indigo-900 border-indigo-200",
      title: "Bachelor of Computer Applications (BCA)",
      specializations: "Programming • Artificial Intelligence • Data Science"
    }
  ];

  const initiatives = [
    {
      icon: Building2,
      title: "IAS & KAS Coaching Wing",
      desc: "Daily syllabus guidance, NCERT foundational modules, and mock exams for UPSC & KPSC civil service aspirants."
    },
    {
      icon: Laptop,
      title: "Digital Skill Development",
      desc: "Hands-on training in computer applications, communication proficiency, and modern workplace technology tools."
    },
    {
      icon: Users,
      title: "Personal Mentorship Cell",
      desc: "One-on-one academic counseling, career path mapping, and competitive test guidance for every enrolled student."
    }
  ];

  const homepageTestimonials = [
    {
      quote:
        "The integrated learning approach helped me balance my degree studies while preparing for competitive examinations. The mentorship and guidance have been invaluable.",
      name: "Rajesh Gowda",
      program: "B.Com. (Civil Services KAS Aspirant)"
    },
    {
      quote:
        "The Trishul Model has given me confidence in academics, competitive preparation, and career development. I feel prepared for multiple career opportunities.",
      name: "Ananya Sharma",
      program: "B.Sc. (Banking & SSC Batch)"
    },
    {
      quote:
        "The faculty members are supportive, the learning environment is inspiring, and the college truly focuses on every student's growth.",
      name: "Vijay Kumar",
      program: "BBA (CA Foundation Scholar)"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % collegeImages.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [collegeImages.length]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + collegeImages.length) % collegeImages.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % collegeImages.length);
  };

  return (
    <div id="home" className="w-full bg-slate-50">
      {/* ========================================================================= */}
      {/* 1. HERO BANNER                                                           */}
      {/* ========================================================================= */}
      <section id="hero-welcome-parent" className="w-full relative">
        <div className="relative overflow-hidden bg-[#0B192C] text-white py-16 sm:py-24 lg:py-28 min-h-[540px] sm:min-h-[600px] flex items-center">
          {/* Background Image Carousel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={collegeImages[currentSlide].url}
                alt={collegeImages[currentSlide].title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              {/* Academic Navy Overlay for Strong Contrast */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#0B192C]/85 via-[#1E3A8A]/70 to-[#0B192C]/90" />
            </motion.div>
          </AnimatePresence>

          {/* Content Container */}
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center w-full">
            <div className="max-w-4xl mx-auto space-y-6">
              {/* Top Tagline */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center bg-[#0B192C]/70 border border-amber-400/40 px-4 py-1.5 rounded-full text-amber-300 text-xs sm:text-sm font-bold shadow-sm"
              >
                <span>Shape Your Future with Purpose. Lead with Excellence.</span>
              </motion.div>

              {/* Main Title */}
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="text-3xl min-[380px]:text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-display leading-[1.12]"
              >
                Welcome to Sri Vidya Chetana Degree College
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="text-slate-100/95 text-sm sm:text-base lg:text-lg leading-relaxed font-normal max-w-3xl mx-auto text-center"
              >
                At Sri Vidya Chetana Degree College, education goes beyond earning a degree. We empower students with academic excellence, competitive examination preparation, and career-oriented skill development through our unique Trishul Model, helping them excel in higher education, government services, and the corporate world.
              </motion.p>

              {/* Admissions Open Announcement Badge */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="pt-1"
              >
                <span className="inline-flex items-center gap-2 bg-[#FBBF24] text-[#0B192C] px-5 py-2 rounded-full font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-md border border-amber-300">
                  <GraduationCap size={16} className="shrink-0" />
                  <span>Admissions Open for Academic Year 2026–27</span>
                </span>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-3.5 justify-center items-center pt-2"
              >
                <button
                  type="button"
                  id="hero-explore-courses-btn"
                  onClick={() => navigate("/courses")}
                  className="bg-white hover:bg-slate-100 text-[#1E3A8A] font-extrabold text-sm px-7 py-3.5 min-h-[46px] rounded-xl shadow-md transition-colors duration-200 cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2"
                >
                  <span>Explore Courses</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  type="button"
                  id="hero-apply-now-btn"
                  onClick={() => navigate("/admissions")}
                  className="bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B192C] font-extrabold text-sm px-7 py-3.5 min-h-[46px] rounded-xl shadow-md transition-colors duration-200 cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-amber-300"
                >
                  <span>Apply Now</span>
                  <ArrowRight size={16} />
                </button>
              </motion.div>
            </div>
          </div>

          {/* Carousel Arrow Controls */}
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0B192C]/70 hover:bg-[#0B192C] text-amber-300 border border-white/20 transition-colors z-20 cursor-pointer hidden md:flex items-center justify-center"
            aria-label="Previous Background Image"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0B192C]/70 hover:bg-[#0B192C] text-amber-300 border border-white/20 transition-colors z-20 cursor-pointer hidden md:flex items-center justify-center"
            aria-label="Next Background Image"
          >
            <ChevronRight size={20} />
          </button>

          {/* Carousel Dot Indicators */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
            {collegeImages.map((img, index) => (
              <button
                type="button"
                key={img.id}
                onClick={() => setCurrentSlide(index)}
                className="p-2 cursor-pointer flex items-center justify-center"
                aria-label={`Switch to slide ${index + 1}`}
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    currentSlide === index ? "bg-[#FBBF24] w-7" : "bg-white/45 hover:bg-white/75 w-2"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. WELCOME TO SRI VIDYA CHETANA DEGREE COLLEGE                            */}
        {/* ========================================================================= */}
        <div className="py-14 sm:py-20 bg-slate-50 border-t border-slate-200/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border border-slate-200/90 shadow-sm p-6 sm:p-10 lg:p-12 rounded-2xl space-y-8">
              {/* Header */}
              <div className="space-y-3 text-center max-w-3xl mx-auto">
                <span className="inline-block text-[#1E3A8A] text-[11px] font-extrabold tracking-[0.18em] uppercase bg-amber-50 border border-amber-300/80 px-4 py-1.5 rounded-full">
                  INSTITUTIONAL OVERVIEW
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1E3A8A] tracking-tight font-display">
                  Welcome to Sri Vidya Chetana Degree College
                </h2>
                <p className="text-amber-700 text-sm sm:text-base font-bold tracking-wide text-center">
                  Empowering Students. Inspiring Excellence. Building Futures.
                </p>
                <div className="w-16 h-1 bg-gradient-to-r from-[#1E3A8A] to-[#F59E0B] mx-auto rounded-full" />
              </div>

              {/* Content */}
              <div className="space-y-5 text-slate-600 text-sm sm:text-base leading-relaxed text-left">
                <p>
                  Established in 2026, Sri Vidya Chetana Degree College is a premier institution committed to delivering quality higher education with a strong focus on academic excellence, career readiness, and holistic student development. Managed by the Sri Vidya Chetana Educational &amp; Charitable Trust (R.) and affiliated with Bengaluru North University, the college offers undergraduate programmes in B.A., B.Com., B.Sc., BBA, and BCA.
                </p>

                <p>
                  At Sri Vidya Chetana Degree College, education goes beyond the classroom. Through our unique Trishul Model, we integrate Academic Excellence, Competitive Examination Preparation, and Industry Skill Development, enabling students to pursue their university degree while preparing for careers in government services, higher education, entrepreneurship, and the corporate sector.
                </p>

                <p>
                  With experienced faculty, personalized mentoring, modern teaching methodologies, and a student-centric learning environment, we nurture confident, competent, and socially responsible graduates who are prepared to lead and contribute meaningfully to society.
                </p>
              </div>

              {/* Slogan Callout */}
              <div className="py-5 px-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-center">
                <h3 className="text-base sm:text-xl md:text-2xl font-extrabold text-[#1E3A8A] tracking-tight text-center font-display">
                  “One Degree. Three Advantages. Unlimited Opportunities.”
                </h3>
              </div>

              {/* Read More Link */}
              <div className="flex justify-center pt-1">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-[#1E3A8A] hover:bg-[#0B192C] text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-sm transition-colors duration-200 cursor-pointer"
                >
                  <span>Read More About Us</span>
                  <ArrowRight size={16} className="text-[#FBBF24]" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. WHY CHOOSE SRI VIDYA CHETANA DEGREE COLLEGE?                           */}
        {/* ========================================================================= */}
        <div className="py-14 sm:py-20 bg-white border-t border-slate-200/80 w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
            <div className="text-center space-y-3 max-w-3xl mx-auto">
              <span className="inline-block text-[#1E3A8A] text-[11px] font-extrabold tracking-[0.18em] uppercase bg-amber-50 border border-amber-300/80 px-4 py-1.5 rounded-full">
                WHY US
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1E3A8A] font-display tracking-tight">
                Why Choose Sri Vidya Chetana Degree College?
              </h2>
              <div className="w-16 h-1 bg-[#F59E0B] mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {whyChooseItems.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={index}
                    className="academic-card p-6 flex flex-col justify-start space-y-3.5 bg-slate-50/70"
                  >
                    <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200/80 text-[#1E3A8A] flex items-center justify-center shrink-0">
                      <IconComponent size={22} className="text-[#1E3A8A]" />
                    </div>
                    <h3 className="text-base font-extrabold text-[#1E3A8A] leading-snug font-display">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal text-left">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. OUR COURSES                                                            */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="inline-block text-[#1E3A8A] text-[11px] font-extrabold tracking-[0.18em] uppercase bg-amber-50 border border-amber-300/80 px-4 py-1.5 rounded-full">
              ACADEMIC OFFERINGS
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1E3A8A] font-display tracking-tight">
              Our Courses
            </h2>
            <p className="text-slate-600 text-sm sm:text-base text-center">
              We offer undergraduate programmes designed to prepare students for academic excellence and successful careers.
            </p>
            <div className="w-16 h-1 bg-[#F59E0B] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {courseShowcase.map((course, idx) => (
              <Link
                key={course.slug}
                to={`/courses/${course.slug}`}
                className={`academic-card p-6 sm:p-7 flex flex-col justify-between group ${
                  idx < 3 ? "lg:col-span-2" : "lg:col-span-3"
                }`}
              >
                <div className="space-y-4">
                  <span
                    className={`inline-block text-[11px] font-bold px-3 py-1 rounded-full border ${course.badgeClass}`}
                  >
                    {course.badge}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#1E3A8A] group-hover:text-amber-600 transition-colors font-display leading-snug">
                    {course.title}
                  </h3>
                  <div className="pt-3 border-t border-slate-100 text-slate-700 text-xs sm:text-sm font-medium space-y-1.5">
                    <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider text-left">
                      Specializations
                    </p>
                    <p className="text-slate-700 font-semibold leading-relaxed text-left">
                      {course.specializations}
                    </p>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1E3A8A] group-hover:text-amber-600 transition-colors">
                  <span>Explore Programme</span>
                  <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => navigate("/courses")}
              className="bg-[#1E3A8A] hover:bg-[#0B192C] text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 rounded-xl shadow-sm transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <span>View All Course Details</span>
              <ArrowRight size={16} className="text-[#FBBF24]" />
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. RECENT INITIATIVES                                                     */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 bg-[#0B192C] text-white relative border-t border-amber-400/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-3 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-amber-400/15 text-amber-300 border border-amber-400/30 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider">
              <Zap size={14} className="text-amber-400" />
              <span>Future-Ready Education</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white font-display tracking-tight">
              Recent Initiatives
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-center">
              Our latest initiatives are designed to provide students with an educational experience that extends far beyond the classroom.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {initiatives.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#12243D] p-6 sm:p-7 rounded-2xl border border-white/10 hover:border-amber-400/40 transition-colors space-y-3.5"
                >
                  <div className="w-11 h-11 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center">
                    <IconComp size={22} className="text-[#FBBF24]" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white font-display">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed text-left">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. INTEGRATED DEGREE PROGRAMME (TRISHUL MODEL)                            */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 bg-white relative border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="inline-block text-[#1E3A8A] text-[11px] font-extrabold tracking-[0.18em] uppercase bg-amber-50 border border-amber-300/80 px-4 py-1.5 rounded-full">
              INTEGRATED DEGREE PROGRAMME
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1E3A8A] tracking-tight font-display">
              Integrated Degree Programme
            </h2>
            <p className="text-amber-700 font-bold text-base sm:text-lg text-center">
              Study Your Degree. Build Your Career. Achieve Your Dream.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-center">
              Our Integrated Degree Programme enables students to pursue their university degree while simultaneously preparing for competitive examinations and developing industry-relevant skills.
            </p>
            <div className="w-16 h-1 bg-[#F59E0B] mx-auto rounded-full" />
          </div>

          {/* Custom Animated SVG Trishul Learning Model */}
          <div className="pt-4">
            <TrishulModel />
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. TESTIMONIALS                                                           */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 bg-[#0B192C] text-white relative border-t border-amber-400/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12 text-center">
          <div className="space-y-3 max-w-3xl mx-auto">
            <span className="inline-block text-amber-300 text-[11px] font-extrabold tracking-[0.18em] uppercase bg-amber-400/10 border border-amber-400/30 px-4 py-1.5 rounded-full">
              TESTIMONIALS
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white font-display tracking-tight">
              What Our Students Say
            </h2>
            <div className="w-16 h-1 bg-[#FBBF24] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {homepageTestimonials.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#12243D] p-7 rounded-2xl border border-white/10 hover:border-amber-400/40 transition-colors flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3.5">
                  <Quote size={28} className="text-[#FBBF24] opacity-80" />
                  <p className="text-slate-200 text-sm leading-relaxed italic text-left">
                    "{item.quote}"
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <h3 className="text-[#FBBF24] font-bold text-sm font-display">
                    — {item.name}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium mt-0.5 text-left">
                    {item.program}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. CONTACT US & ADMISSIONS FORM                                           */}
      {/* ========================================================================= */}
      <Contact branding={branding} admissions={admissions} courses={courses} />
    </div>
  );
}
