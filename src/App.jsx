import React, { Component, useState, useEffect, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation, Link } from "react-router-dom";
import { INITIAL_CMS_DATA } from "./data.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Footer from "./components/Footer.jsx";
import Chatbot from "./components/Chatbot.jsx";
import SEO from "./components/SEO.jsx";

// Lazy load secondary routes for optimized bundle splitting
const About = lazy(() => import("./components/About.jsx"));
const Courses = lazy(() => import("./components/Courses.jsx"));
const CourseDetails = lazy(() => import("./components/CourseDetails.jsx"));
const CompetitiveExams = lazy(() => import("./components/CompetitiveExams.jsx"));
const Departments = lazy(() => import("./components/Departments.jsx"));
const WhyChoose = lazy(() => import("./components/WhyChoose.jsx"));
const RecentNews = lazy(() => import("./components/RecentNews.jsx"));
const JobUpdates = lazy(() => import("./components/JobUpdates.jsx"));
const Downloads = lazy(() => import("./components/Downloads.jsx"));
const Gallery = lazy(() => import("./components/Gallery.jsx"));
const Admissions = lazy(() => import("./components/Admissions.jsx"));
const Contact = lazy(() => import("./components/Contact.jsx"));
const RefundPolicy = lazy(() => import("./components/RefundPolicy.jsx"));
const PrivacyPolicy = lazy(() => import("./components/PrivacyPolicy.jsx"));
const TermsConditions = lazy(() => import("./components/TermsConditions.jsx"));

// ErrorBoundary for graceful runtime error recovery
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center px-4 py-16 bg-slate-50">
          <div className="academic-card max-w-md p-8 text-center space-y-4">
            <h1 className="text-xl font-extrabold text-[#1E3A8A] font-display">
              Something Went Wrong
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 text-center">
              An unexpected error occurred while loading this page. Please reload or return to the homepage.
            </p>
            <button
              type="button"
              onClick={() => window.location.assign("/")}
              className="px-6 py-3 rounded-xl bg-[#1E3A8A] hover:bg-[#0B192C] text-[#FBBF24] font-bold text-xs cursor-pointer transition-colors"
            >
              Return to Home
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// 404 Not Found Page
function NotFoundPage() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4 py-16 bg-slate-50">
      <SEO
        title="Page Not Found | Sri Vidya Chetana Degree College"
        description="The requested page could not be found on Sri Vidya Chetana Degree College."
        robots="noindex, nofollow"
      />
      <div className="academic-card max-w-lg w-full p-8 sm:p-10 text-center space-y-5">
        <span className="inline-block text-xs font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full bg-amber-50 text-[#1E3A8A] border border-amber-200">
          404 • Page Not Found
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E3A8A] font-display">
          Page Not Found
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-center">
          The page you are looking for may have been moved or does not exist.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            to="/"
            className="px-6 py-3 rounded-xl bg-[#1E3A8A] hover:bg-[#0B192C] text-[#FBBF24] font-bold text-xs transition-colors"
          >
            Return to Home
          </Link>
          <Link
            to="/courses"
            className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#1E3A8A] font-bold text-xs transition-colors"
          >
            Explore Courses
          </Link>
        </div>
      </div>
    </div>
  );
}

// ScrollToTop component to reset window scroll position on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// HomePage Component
function HomePage({ cmsData }) {
  return (
    <>
      <SEO
        title="Sri Vidya Chetana Degree College | Integrated Degree & Competitive Exam Coaching"
        description="Sri Vidya Chetana Degree College in Chintamani, Karnataka. Affiliated to Bengaluru North University. Offering B.A, B.Com, B.Sc, BBA, and BCA integrated with UPSC IAS, KPSC KAS, Banking, SSC, Railways & CA coaching."
        canonical="https://srividyachetana.in/"
        breadcrumbs={[{ name: "Home", url: "https://srividyachetana.in/" }]}
      />
      <Hero
        branding={cmsData.branding}
        whyChoose={cmsData.whyChoose}
        admissions={cmsData.admissions}
        courses={cmsData.courses}
      />
    </>
  );
}

export default function App() {
  const [cmsData] = useState(INITIAL_CMS_DATA);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-slate-50 relative selection:bg-blue-600 selection:text-white">
        {/* Website Header */}
        <Header branding={cmsData.branding} />

        {/* Main Website Sections via Router */}
        <main className="flex-grow">
          <ErrorBoundary>
            <Suspense
              fallback={
                <div className="min-h-[50vh] flex items-center justify-center">
                  <div className="w-8 h-8 border-4 border-[#1E3A8A] border-t-amber-400 rounded-full animate-spin" />
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<HomePage cmsData={cmsData} />} />
                <Route path="/about" element={<About />} />
                <Route path="/courses" element={<Courses courses={cmsData.courses} />} />
                <Route
                  path="/courses/:slug"
                  element={
                    <CourseDetails
                      courses={cmsData.courses}
                      branding={cmsData.branding}
                      admissions={cmsData.admissions}
                    />
                  }
                />
                <Route path="/competitive-exams" element={<CompetitiveExams />} />
                <Route path="/departments" element={<Departments departments={cmsData.departments} />} />
                <Route path="/why-us" element={<WhyChoose whyChoose={cmsData.whyChoose} />} />
                <Route
                  path="/recent-news"
                  element={<RecentNews newsAndAnnouncements={cmsData.newsAndAnnouncements} />}
                />
                <Route
                  path="/job-updates"
                  element={<JobUpdates newsAndAnnouncements={cmsData.newsAndAnnouncements} />}
                />
                <Route path="/downloads" element={<Downloads />} />
                <Route path="/gallery" element={<Gallery gallery={cmsData.gallery} />} />
                <Route
                  path="/admissions"
                  element={
                    <Admissions
                      admissions={cmsData.admissions}
                      branding={cmsData.branding}
                      courses={cmsData.courses}
                      formId="Admissions_Main_Portal"
                    />
                  }
                />
                <Route
                  path="/contact"
                  element={
                    <Contact
                      branding={cmsData.branding}
                      admissions={cmsData.admissions}
                      courses={cmsData.courses}
                    />
                  }
                />
                <Route path="/refund-policy" element={<RefundPolicy />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms-and-conditions" element={<TermsConditions />} />
                <Route path="/terms-conditions" element={<TermsConditions />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>

        {/* Footer Sitemap */}
        <Footer
          branding={cmsData.branding}
          courses={cmsData.courses}
          departments={cmsData.departments}
        />

        {/* Floating Campus Help Assistant */}
        <Chatbot />
      </div>
    </BrowserRouter>
  );
}
