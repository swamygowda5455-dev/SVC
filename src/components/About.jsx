import React from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  Target,
  CheckCircle2,
  Award,
  Shield,
  Users,
  Compass,
  Lightbulb,
  TrendingUp,
  Globe,
  Heart,
  Flag,
  Quote,
  ArrowRight,
  GraduationCap,
  Building2
} from "lucide-react";
import SEO from "./SEO.jsx";

export default function About() {
  const introParagraphs = [
    "Sri Vidya Chetana Degree College, established in 2026, is a career-oriented institution committed to providing quality higher education that empowers students with knowledge, skills, values, and confidence. Managed by the Sri Vidya Chetana Educational & Charitable Trust (R.) and affiliated with Bengaluru North University, the college offers undergraduate programmes in B.A., B.Com., B.Sc., BBA, and BCA.",
    "The college's unique Integrated Degree Programme combines university education with structured coaching for UPSC Civil Services (IAS/IPS/IFS), KPSC (KAS), Banking, SSC, Railways, and Chartered Accountancy (CA). This enables students to earn a university degree while preparing for competitive examinations and rewarding careers.",
    "At Sri Vidya Chetana Degree College, we believe education goes beyond academics. We focus on developing leadership, communication, critical thinking, digital literacy, personality, and employability skills, while nurturing ethical values and social responsibility.",
    "Our mission is to empower students from both rural and urban communities through accessible, affordable, and career-focused education. With experienced faculty, continuous mentoring, and a student-centric learning environment, we prepare graduates to excel in higher education, public service, industry, entrepreneurship, and lifelong learning.",
    "At Sri Vidya Chetana Degree College, we don't just educate students—we prepare future leaders to serve society and contribute to the nation's progress."
  ];

  const missionList = [
    "To provide quality, affordable, and student-centric higher education that fosters academic excellence and holistic development.",
    "To integrate university education with structured coaching for UPSC Civil Services, KPSC (KAS), Banking, SSC, Railways, and Chartered Accountancy (CA).",
    "To develop leadership, communication, analytical, digital, and employability skills that prepare students for higher education, careers, and entrepreneurship.",
    "To empower students from rural and urban communities through inclusive, accessible, and career-oriented education.",
    "To promote women's education, leadership, and equal opportunities for personal and professional growth.",
    "To nurture ethical values, discipline, innovation, lifelong learning, and social responsibility.",
    "To prepare competent graduates who contribute meaningfully to society, the nation, and the global community."
  ];

  const coreValues = [
    { title: "Academic Excellence", desc: "Striving for the highest standards in teaching, learning, and student achievement.", icon: Award },
    { title: "Integrity & Ethics", desc: "Upholding honesty, transparency, accountability, and ethical conduct in all our actions.", icon: Shield },
    { title: "Student-Centric Learning", desc: "Creating an inclusive learning environment that supports the growth and success of every student.", icon: Users },
    { title: "Leadership", desc: "Inspiring students to lead with vision, confidence, responsibility, and service.", icon: Compass },
    { title: "Innovation", desc: "Encouraging creativity, critical thinking, and continuous improvement in learning and problem-solving.", icon: Lightbulb },
    { title: "Skill Development", desc: "Equipping students with communication, digital, analytical, and employability skills for future success.", icon: TrendingUp },
    { title: "Inclusivity & Equal Opportunity", desc: "Respecting diversity and ensuring equal opportunities for students from all backgrounds.", icon: Globe },
    { title: "Women's Empowerment", desc: "Promoting education, leadership, confidence, and equal participation for women.", icon: Heart },
    { title: "Respect & Discipline", desc: "Fostering mutual respect, self-discipline, and professionalism within the campus community.", icon: CheckCircle2 },
    { title: "Social Responsibility", desc: "Encouraging compassion, environmental awareness, community engagement, and responsible citizenship.", icon: Users },
    { title: "Nation Building", desc: "Preparing responsible graduates who contribute to the progress and development of India.", icon: Flag }
  ];

  const visionPillars = [
    { title: "Academic Excellence", desc: "Setting benchmarks in higher education through quality curriculum, innovative teaching, and continuous assessment." },
    { title: "Holistic Development", desc: "Integrating degree education with competitive examination prep and industry skill development." },
    { title: "Ethical & Values-Driven Leadership", desc: "Instilling discipline, moral integrity, empathy, and responsible leadership in every graduate." },
    { title: "Nation Building & Social Empowerment", desc: "Nurturing socially conscious citizens equipped to serve the nation in public, corporate, and social sectors." }
  ];

  return (
    <div id="about" className="bg-[#F7F9FC] min-h-screen">
      <SEO
        title="About Us | Sri Vidya Chetana Degree College - History, Vision & Mission"
        description="Discover Sri Vidya Chetana Degree College, managed by Sri Vidya Chetana Educational & Charitable Trust (R.) and affiliated with Bengaluru North University. Learn about our vision, mission, and Trishul Learning Model."
        canonical="https://srividyachetana.in/about"
        breadcrumbs={[
          { name: "Home", url: "https://srividyachetana.in/" },
          { name: "About Us", url: "https://srividyachetana.in/about" }
        ]}
      />

      {/* ===================================================================== */}
      {/* 1. ABOUT HERO BANNER                                                  */}
      {/* ===================================================================== */}
      <section className="bg-[#14213D] text-white border-b border-white/10 py-14 sm:py-20">
        <div className="container-site">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#13B8A6] text-xs font-mono font-medium uppercase tracking-wider bg-white/5 border border-white/15 px-3.5 py-1 rounded-full">
              About Us
            </span>
            <h1 className="fluid-h1 text-white">
              About Sri Vidya Chetana Degree College
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              Empowering students with academic excellence, competitive coaching, and values for lifelong success.
            </p>
          </div>
        </div>
      </section>

      <div className="container-site py-12 sm:py-16 space-y-12 sm:space-y-16">
        {/* ===================================================================== */}
        {/* 2. ABOUT THE COLLEGE (EDITORIAL LAYOUT)                               */}
        {/* ===================================================================== */}
        <section aria-labelledby="about-college-heading" className="academic-card p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Main Narrative */}
            <div className="lg:col-span-8 space-y-5 text-[#475569] text-sm sm:text-base leading-relaxed text-left">
              <div className="flex items-center gap-3 pb-3 border-b border-[#E5EAF1]">
                <div className="w-10 h-10 rounded-[10px] bg-[#F7F9FC] border border-[#E5EAF1] text-[#3157D5] flex items-center justify-center shrink-0">
                  <Building2 size={20} />
                </div>
                <h2 id="about-college-heading" className="fluid-h3 text-[#14213D]">
                  About the College
                </h2>
              </div>

              {introParagraphs.slice(0, -1).map((para, idx) => (
                <p key={idx} className="text-[#475569] leading-relaxed text-left">
                  {para}
                </p>
              ))}

              <div className="p-5 rounded-[12px] bg-[#F7F9FC] border-l-4 border-l-[#3157D5] border border-[#E5EAF1]">
                <p className="font-semibold text-[#14213D] text-sm sm:text-base leading-relaxed text-left">
                  {introParagraphs[introParagraphs.length - 1]}
                </p>
              </div>
            </div>

            {/* Institutional Summary Sidebar */}
            <aside className="lg:col-span-4 bg-[#F7F9FC] rounded-[16px] border border-[#E5EAF1] p-6 space-y-5">
              <div className="space-y-1 border-b border-[#E5EAF1] pb-3">
                <span className="text-[11px] font-mono font-medium uppercase tracking-wider text-[#13B8A6]">
                  Institutional Profile
                </span>
                <h3 className="text-base font-bold text-[#14213D] font-display">
                  Key Academic Pillars
                </h3>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="space-y-1">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#68758A]">Established</p>
                  <p className="font-semibold text-[#202B3C]">2026</p>
                </div>

                <div className="space-y-1">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#68758A]">Managed By</p>
                  <p className="font-semibold text-[#202B3C] leading-snug">
                    Sri Vidya Chetana Educational &amp; Charitable Trust (R.)
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#68758A]">Affiliation</p>
                  <p className="font-semibold text-[#202B3C]">Bengaluru North University</p>
                </div>

                <div className="space-y-1">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#68758A]">Undergraduate Programmes</p>
                  <p className="font-semibold text-[#202B3C]">B.A., B.Com., B.Sc., BBA, and BCA</p>
                </div>

                <div className="space-y-1">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#68758A]">Integrated Coaching</p>
                  <p className="font-semibold text-[#202B3C] leading-snug">
                    UPSC (IAS/IPS/IFS), KPSC (KAS), Banking, SSC, Railways &amp; CA
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 3. VISION & MISSION CARDS                                             */}
        {/* ===================================================================== */}
        <section aria-label="Vision and Mission" className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {/* Vision Card */}
          <div className="academic-card p-6 sm:p-9 flex flex-col justify-between space-y-6 h-full">
            <div className="space-y-5">
              <div className="flex items-center gap-3.5 border-b border-[#E5EAF1] pb-4">
                <div className="w-11 h-11 rounded-[10px] bg-[#F7F9FC] text-[#3157D5] border border-[#E5EAF1] flex items-center justify-center shrink-0">
                  <Eye size={20} />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase font-medium text-[#13B8A6] tracking-wider">
                    Institutional Roadmap
                  </span>
                  <h2 className="text-2xl font-bold text-[#14213D] font-display">
                    Vision
                  </h2>
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-[12px] bg-[#F7F9FC] border border-[#E5EAF1] text-[#202B3C] font-medium text-sm sm:text-base leading-relaxed italic border-l-4 border-l-[#13B8A6] text-left">
                "To be a centre of excellence in higher education by empowering students with knowledge, skills, values, and leadership to become competent professionals, responsible citizens, and future leaders who contribute to nation-building."
              </div>

              <div className="space-y-3 pt-1">
                <h3 className="text-xs font-mono font-medium text-[#3157D5] uppercase tracking-wider">
                  Strategic Pillars
                </h3>
                <div className="space-y-3">
                  {visionPillars.map((pillar, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-[#475569] text-xs sm:text-sm">
                      <CheckCircle2 size={17} className="text-[#13B8A6] shrink-0 mt-0.5" />
                      <div className="text-left">
                        <strong className="font-semibold text-[#14213D]">{pillar.title}: </strong>
                        <span className="text-[#475569] leading-relaxed">{pillar.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E5EAF1] text-[11px] font-mono text-[#68758A] tracking-wider uppercase">
              Academic Excellence • Leadership • Nation Building
            </div>
          </div>

          {/* Mission Card */}
          <div className="academic-card p-6 sm:p-9 flex flex-col justify-between space-y-6 h-full">
            <div className="space-y-5">
              <div className="flex items-center gap-3.5 border-b border-[#E5EAF1] pb-4">
                <div className="w-11 h-11 rounded-[10px] bg-[#F7F9FC] text-[#3157D5] border border-[#E5EAF1] flex items-center justify-center shrink-0">
                  <Target size={20} />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase font-medium text-[#3157D5] tracking-wider">
                    Core Commitments
                  </span>
                  <h2 className="text-2xl font-bold text-[#14213D] font-display">
                    Mission
                  </h2>
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-[12px] bg-[#F7F9FC] border border-[#E5EAF1] text-[#202B3C] font-medium text-sm sm:text-base leading-relaxed border-l-4 border-l-[#3157D5] text-left">
                Our core commitments to nurture student success, empower diverse communities, and deliver career-focused educational excellence.
              </div>

              <ul className="space-y-3 pt-1">
                {missionList.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[#475569] text-xs sm:text-sm">
                    <CheckCircle2 size={17} className="text-[#3157D5] shrink-0 mt-0.5" />
                    <span className="leading-relaxed text-left">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#E5EAF1] text-[11px] font-mono text-[#68758A] tracking-wider uppercase">
              Affordability • Integrated Learning • Inclusivity
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 4. CORE VALUES GRID                                                   */}
        {/* ===================================================================== */}
        <section aria-labelledby="core-values-heading" className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-block text-[#3157D5] text-xs font-mono font-medium uppercase tracking-wider bg-[#FFFFFF] border border-[#E5EAF1] px-3.5 py-1 rounded-full">
              Institutional Ethos
            </span>
            <h2 id="core-values-heading" className="fluid-h2 text-[#14213D]">
              Core Values
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] text-center">
              The foundational principles guiding our educational excellence and student development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <div
                  key={idx}
                  className="academic-card p-6 space-y-3 flex flex-col justify-start"
                >
                  <div className="w-10 h-10 rounded-[10px] bg-[#F7F9FC] text-[#3157D5] border border-[#E5EAF1] flex items-center justify-center shrink-0">
                    <IconComp size={19} />
                  </div>
                  <h3 className="text-base font-bold text-[#14213D] font-display">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed text-left">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 5. PRINCIPAL'S MESSAGE                                                */}
        {/* ===================================================================== */}
        <section aria-labelledby="principals-message-heading" className="academic-card p-6 sm:p-10 lg:p-12 space-y-6">
          <div className="flex items-center gap-3.5 border-b border-[#E5EAF1] pb-4">
            <div className="w-11 h-11 rounded-[10px] bg-[#F7F9FC] text-[#3157D5] border border-[#E5EAF1] flex items-center justify-center shrink-0">
              <Quote size={20} />
            </div>
            <div>
              <p className="text-[11px] font-mono text-[#13B8A6] font-medium uppercase tracking-wider">
                Leadership Desk
              </p>
              <h2 id="principals-message-heading" className="fluid-h3 text-[#14213D]">
                Principal's Message
              </h2>
            </div>
          </div>

          <div className="space-y-4 text-[#475569] text-sm sm:text-base leading-relaxed text-left max-w-4xl">
            <p className="font-semibold text-[#14213D] text-base sm:text-lg text-left">
              Dear Students, Parents, and Well-Wishers,
            </p>
            <p className="font-semibold text-[#202B3C] text-left">
              Welcome to Sri Vidya Chetana Degree College.
            </p>
            <p className="text-left">
              Education is not merely about earning a degree; it is about developing knowledge, character, skills, and the confidence to face future challenges. At Sri Vidya Chetana Degree College, we are committed to providing a student-centric learning environment that promotes academic excellence, critical thinking, ethical values, and holistic development.
            </p>
            <p className="text-left">
              Our unique Integrated Degree Programme combines university education with structured coaching for UPSC Civil Services (IAS/IPS/IFS), KPSC (KAS), Banking, SSC, Railways, and Chartered Accountancy (CA). This approach enables students to build a strong academic foundation while preparing for competitive examinations and diverse career opportunities.
            </p>
            <p className="text-left">
              With the guidance of our dedicated faculty and mentors, students are encouraged to develop leadership, communication, digital, and employability skills that will help them succeed in higher education, professional careers, entrepreneurship, and public service.
            </p>
            <p className="text-left">
              I encourage every student to make the most of the opportunities available, pursue excellence with determination, uphold integrity in all actions, and strive to become responsible citizens who contribute positively to society and the nation.
            </p>
            <p className="text-left">
              I wish you a rewarding, successful, and inspiring academic journey at Sri Vidya Chetana Degree College.
            </p>

            <div className="pt-5 border-t border-[#E5EAF1] flex flex-col items-start gap-0.5 font-display">
              <p className="font-bold text-base text-[#14213D]">Principal</p>
              <p className="text-[#3157D5] font-mono font-medium text-xs tracking-wider uppercase">
                Sri Vidya Chetana Degree College
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 6. ADMISSIONS CTA                                                     */}
        {/* ===================================================================== */}
        <section className="bg-[#14213D] text-white rounded-[22px] p-7 sm:p-10 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[#13B8A6] text-xs font-mono font-medium uppercase tracking-wider">
              <GraduationCap size={16} />
              <span>Admissions Open for Academic Year 2026–27</span>
            </span>
            <h2 className="fluid-h3 text-white">
              Begin Your Integrated Degree Journey at Sri Vidya Chetana
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed text-left">
              Explore our Bengaluru North University degree programmes or submit an admission enquiry online.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link
              to="/courses"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[10px] bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-xs sm:text-sm transition-colors min-h-[44px]"
            >
              <span>Explore Courses</span>
            </Link>
            <Link
              to="/admissions"
              className="btn-primary w-full sm:w-auto"
            >
              <span>Apply Now</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
