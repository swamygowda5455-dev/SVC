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
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

export default function Hero({ branding, admissions, courses }) {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const reducedMotion = useReducedMotion();

  const collegeImages = [
    {
      id: "bg-1",
      url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80",
      title: "Sri Vidya Chetana Degree College Campus"
    },
    {
      id: "bg-2",
      url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1600&q=80",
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
      title: "Bachelor of Arts (B.A.)",
      specializations: "Economics • Political Science • Journalism & Mass Communication"
    },
    {
      slug: "bcom",
      badge: "Commerce & Finance",
      title: "Bachelor of Commerce (B.Com.)",
      specializations: "Accounting • Finance • Taxation • Business Studies"
    },
    {
      slug: "bsc",
      badge: "Science Stream",
      title: "Bachelor of Science (B.Sc.)",
      specializations: "Physics • Mathematics • Computer Science"
    },
    {
      slug: "bba",
      badge: "Business & Leadership",
      title: "Bachelor of Business Administration (BBA)",
      specializations: "Business Management • Marketing • Entrepreneurship"
    },
    {
      slug: "bca",
      badge: "Computer Technology",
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
    <div id="home" className="w-full bg-[#F7F9FC]">
      {/* ========================================================================= */}
      {/* 1. EDITORIAL SPLIT HERO SECTION                                           */}
      {/* ========================================================================= */}
      <section
        id="hero-welcome-parent"
        className="bg-[#FFFFFF] border-b border-[#E5EAF1] py-12 sm:py-16 lg:py-24"
      >
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Column */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="lg:col-span-7 space-y-6 text-left"
            >
              {/* Institutional Eyebrow */}
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#F7F9FC] border border-[#E5EAF1] text-[#3157D5] text-xs font-mono font-medium">
                Shape Your Future with Purpose. Lead with Excellence.
              </div>

              {/* Large Manrope Headline */}
              <h1 className="fluid-hero text-[#14213D]">
                Welcome to Sri Vidya Chetana Degree College
              </h1>

              {/* Supporting Paragraph */}
              <p className="text-[#475569] text-base sm:text-lg leading-relaxed max-w-2xl text-left">
                At Sri Vidya Chetana Degree College, education goes beyond earning a degree. We empower students with academic excellence, competitive examination preparation, and career-oriented skill development through our unique Trishul Model, helping them excel in higher education, government services, and the corporate world.
              </p>

              {/* Admissions Open Tag */}
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-[#13B8A6]/10 border border-[#13B8A6]/30 text-[#14213D] text-xs sm:text-sm font-semibold">
                  <GraduationCap size={16} className="text-[#13B8A6] shrink-0" />
                  <span>Admissions Open for Academic Year 2026–27</span>
                </span>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <button
                  type="button"
                  id="hero-apply-now-btn"
                  onClick={() => navigate("/admissions")}
                  className="btn-primary w-full sm:w-auto"
                >
                  <span>Apply Now</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  type="button"
                  id="hero-explore-courses-btn"
                  onClick={() => navigate("/courses")}
                  className="btn-secondary w-full sm:w-auto"
                >
                  <span>Explore Courses</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>

            {/* Right Framed Campus Visual */}
            <div className="lg:col-span-5">
              <div className="relative rounded-[22px] overflow-hidden border border-[#E5EAF1] bg-[#F7F9FC] shadow-[0_12px_32px_rgba(20,33,61,0.08)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentSlide}
                      src={collegeImages[currentSlide].url}
                      alt={collegeImages[currentSlide].title}
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      initial={reducedMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={reducedMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.45 }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>

                  {/* Carousel Controls */}
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#14213D] border border-[#E5EAF1] shadow-sm transition-colors z-10 cursor-pointer flex items-center justify-center"
                    aria-label="Previous Background Image"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#14213D] border border-[#E5EAF1] shadow-sm transition-colors z-10 cursor-pointer flex items-center justify-center"
                    aria-label="Next Background Image"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                {/* Caption & Dots Bar */}
                <div className="px-4 py-3 bg-[#FFFFFF] border-t border-[#E5EAF1] flex items-center justify-between gap-3">
                  <p className="text-xs font-medium text-[#475569] truncate">
                    {collegeImages[currentSlide].title}
                  </p>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {collegeImages.map((img, index) => (
                      <button
                        type="button"
                        key={img.id}
                        onClick={() => setCurrentSlide(index)}
                        className="p-1 cursor-pointer flex items-center justify-center"
                        aria-label={`Switch to slide ${index + 1}`}
                      >
                        <span
                          className={`block h-2 rounded-full transition-all duration-200 ${
                            currentSlide === index
                              ? "bg-[#3157D5] w-5"
                              : "bg-[#CBD5E1] hover:bg-[#68758A] w-2"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. INSTITUTIONAL INTRODUCTION                                             */}
      {/* ========================================================================= */}
      <section className="section-padding bg-[#F7F9FC] border-b border-[#E5EAF1]">
        <div className="container-standard">
          <div className="academic-card p-6 sm:p-10 lg:p-12 space-y-8">
            <div className="space-y-3 text-center max-w-3xl mx-auto">
              <span className="inline-block text-[#3157D5] text-xs font-mono font-medium uppercase tracking-wider bg-[#F7F9FC] border border-[#E5EAF1] px-3.5 py-1 rounded-full">
                Institutional Overview
              </span>
              <h2 className="fluid-h2 text-[#14213D]">
                Welcome to Sri Vidya Chetana Degree College
              </h2>
              <p className="text-[#13B8A6] text-sm sm:text-base font-semibold text-center">
                Empowering Students. Inspiring Excellence. Building Futures.
              </p>
            </div>

            <div className="space-y-5 text-[#475569] text-sm sm:text-base leading-relaxed text-left max-w-4xl mx-auto">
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

            <div className="py-5 px-6 bg-[#F7F9FC] rounded-[12px] border border-[#E5EAF1] max-w-4xl mx-auto">
              <h3 className="fluid-h4 text-[#14213D] text-center">
                “One Degree. Three Advantages. Unlimited Opportunities.”
              </h3>
            </div>

            <div className="flex justify-center">
              <Link to="/about" className="btn-primary">
                <span>Read More About Us</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. WHY CHOOSE US                                                          */}
      {/* ========================================================================= */}
      <section className="section-padding bg-[#FFFFFF] border-b border-[#E5EAF1]">
        <div className="container-site space-y-12">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="inline-block text-[#3157D5] text-xs font-mono font-medium uppercase tracking-wider bg-[#F7F9FC] border border-[#E5EAF1] px-3.5 py-1 rounded-full">
              Why Us
            </span>
            <h2 className="fluid-h2 text-[#14213D]">
              Why Choose Sri Vidya Chetana Degree College?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseItems.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={index}
                  className="academic-card p-6 flex flex-col justify-start space-y-3.5 bg-[#FFFFFF]"
                >
                  <div className="w-11 h-11 rounded-[10px] bg-[#F7F9FC] border border-[#E5EAF1] text-[#3157D5] flex items-center justify-center shrink-0">
                    <IconComponent size={20} />
                  </div>
                  <h3 className="text-base font-bold text-[#14213D] leading-snug font-display">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed text-left">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. OUR COURSES                                                            */}
      {/* ========================================================================= */}
      <section className="section-padding bg-[#F7F9FC] border-b border-[#E5EAF1]">
        <div className="container-site space-y-12">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="inline-block text-[#3157D5] text-xs font-mono font-medium uppercase tracking-wider bg-[#FFFFFF] border border-[#E5EAF1] px-3.5 py-1 rounded-full">
              Academic Offerings
            </span>
            <h2 className="fluid-h2 text-[#14213D]">Our Courses</h2>
            <p className="text-[#475569] text-sm sm:text-base text-center">
              We offer undergraduate programmes designed to prepare students for academic excellence and successful careers.
            </p>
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
                  <span className="inline-block text-[11px] font-mono font-medium px-3 py-1 rounded-full bg-[#F7F9FC] text-[#3157D5] border border-[#E5EAF1]">
                    {course.badge}
                  </span>
                  <h3 className="text-lg font-bold text-[#14213D] group-hover:text-[#3157D5] transition-colors font-display leading-snug">
                    {course.title}
                  </h3>
                  <div className="pt-3 border-t border-[#E5EAF1] space-y-1.5">
                    <p className="text-[#68758A] text-[11px] font-mono uppercase tracking-wider text-left">
                      Specializations
                    </p>
                    <p className="text-[#202B3C] text-xs sm:text-sm font-medium leading-relaxed text-left">
                      {course.specializations}
                    </p>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-[#E5EAF1] flex items-center justify-between text-xs font-semibold text-[#3157D5] group-hover:text-[#2546B8] transition-colors">
                  <span>Explore Programme</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => navigate("/courses")}
              className="btn-primary"
            >
              <span>View All Course Details</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. RECENT INITIATIVES (Midnight Ink Surface)                              */}
      {/* ========================================================================= */}
      <section className="section-padding bg-[#14213D] text-white">
        <div className="container-site text-center space-y-10">
          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 bg-white/5 text-[#13B8A6] border border-white/15 px-3.5 py-1 rounded-full text-xs font-mono font-medium uppercase tracking-wider">
              Future-Ready Education
            </span>
            <h2 className="fluid-h2 text-white">Recent Initiatives</h2>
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
                  className="bg-white/5 p-6 sm:p-7 rounded-[16px] border border-white/10 hover:border-[#13B8A6]/50 transition-colors space-y-3.5"
                >
                  <div className="w-11 h-11 rounded-[10px] bg-white/10 border border-white/10 flex items-center justify-center">
                    <IconComp size={20} className="text-[#13B8A6]" />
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
      {/* 6. INTEGRATED DEGREE PROGRAMME (TRISHUL LEARNING MODEL)                   */}
      {/* ========================================================================= */}
      <section className="section-padding bg-[#FFFFFF] border-b border-[#E5EAF1]">
        <div className="container-site space-y-10">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="inline-block text-[#3157D5] text-xs font-mono font-medium uppercase tracking-wider bg-[#F7F9FC] border border-[#E5EAF1] px-3.5 py-1 rounded-full">
              Integrated Degree Programme
            </span>
            <h2 className="fluid-h2 text-[#14213D]">Integrated Degree Programme</h2>
            <p className="text-[#13B8A6] font-semibold text-base sm:text-lg text-center">
              Study Your Degree. Build Your Career. Achieve Your Dream.
            </p>
            <p className="text-[#475569] text-sm sm:text-base leading-relaxed text-center">
              Our Integrated Degree Programme enables students to pursue their university degree while simultaneously preparing for competitive examinations and developing industry-relevant skills.
            </p>
          </div>

          <TrishulModel />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. TESTIMONIALS (Midnight Ink Surface)                                    */}
      {/* ========================================================================= */}
      <section className="section-padding bg-[#14213D] text-white">
        <div className="container-site space-y-10 sm:space-y-12 text-center">
          <div className="space-y-3 max-w-3xl mx-auto">
            <span className="inline-block text-[#13B8A6] text-xs font-mono font-medium uppercase tracking-wider bg-white/5 border border-white/15 px-3.5 py-1 rounded-full">
              Testimonials
            </span>
            <h2 className="fluid-h2 text-white">What Our Students Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {homepageTestimonials.map((item, idx) => (
              <div
                key={idx}
                className="bg-white/5 p-7 rounded-[16px] border border-white/10 hover:border-[#3157D5]/60 transition-colors flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3.5">
                  <Quote size={24} className="text-[#13B8A6]" />
                  <p className="text-slate-200 text-sm leading-relaxed italic text-left">
                    "{item.quote}"
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <h3 className="text-white font-bold text-sm font-display">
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
