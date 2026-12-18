import React, { useState, useMemo } from "react";
import {
  Briefcase,
  Search,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  X
} from "lucide-react";
import SEO from "./SEO.jsx";

export default function JobUpdates({ newsAndAnnouncements }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  const jobUpdates = newsAndAnnouncements?.jobUpdates || [];

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return jobUpdates;
    return jobUpdates.filter(
      (job) =>
        job.details.toLowerCase().includes(q) ||
        job.startDate.toLowerCase().includes(q) ||
        job.endDate.toLowerCase().includes(q)
    );
  }, [jobUpdates, searchQuery]);

  const totalPages = Math.ceil(filteredJobs.length / pageSize) || 1;

  const paginatedJobs = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredJobs.slice(start, start + pageSize);
  }, [filteredJobs, currentPage]);

  const resolveDepartment = (details) => {
    if (details.includes("KPSC")) return "KPSC";
    if (details.includes("SBI")) return "SBI";
    if (details.includes("UPSC")) return "UPSC";
    if (details.includes("RRB") || details.includes("Railway")) return "RRB / Railways";
    if (details.includes("SSC")) return "SSC";
    if (details.includes("LIC")) return "LIC";
    if (details.includes("IBPS")) return "IBPS";
    if (details.includes("Police")) return "Karnataka Police";
    const firstWord = details.trim().split(" ")[0];
    return firstWord && firstWord.length > 2 ? firstWord : "Government";
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <SEO
        title="Job Updates & Recruitment Notifications | Sri Vidya Chetana Degree College"
        description="Latest government and corporate job vacancy alerts for KPSC, UPSC, Banking (SBI/IBPS), Railways (RRB), Karnataka State Police (KSP), and corporate campus recruitment drives."
        canonical="https://srividyachetana.in/job-updates"
        breadcrumbs={[
          { name: "Home", url: "https://srividyachetana.in/" },
          { name: "Job Updates", url: "https://srividyachetana.in/job-updates" }
        ]}
      />

      {/* Hero Header */}
      <section className="bg-[#0B192C] text-white border-b border-amber-400/20 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#FBBF24] text-[11px] font-extrabold tracking-[0.2em] uppercase bg-amber-400/10 border border-amber-400/30 px-4 py-1.5 rounded-full">
              CAREER &amp; RECRUITMENT DESK
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
              Job Updates &amp; Recruitment Notifications
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              Latest alerts for KPSC, UPSC, Banking PO/Clerk, Railways, Karnataka State Police, and corporate campus drives.
            </p>
            <div className="w-16 h-1 bg-[#FBBF24] mx-auto rounded-full" />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        {/* Search Bar */}
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 shadow-xs max-w-2xl mx-auto">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search job notifications, government boards, or vacancies..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-11 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-[#1E3A8A] focus:bg-white transition-colors"
              aria-label="Search job updates"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Job Updates Table Card */}
        <div className="academic-card overflow-hidden">
          <div className="px-6 py-5 bg-[#0B192C] text-white flex flex-wrap items-center justify-between gap-3 border-b border-amber-400/20">
            <div className="flex items-center gap-3">
              <Briefcase size={20} className="text-[#FBBF24] shrink-0" />
              <h2 className="text-base sm:text-lg font-extrabold font-display">
                Latest Recruitment Notifications
              </h2>
            </div>
            <span className="text-xs bg-amber-400/15 text-[#FBBF24] px-3 py-1 rounded-full font-bold border border-amber-400/30">
              {filteredJobs.length} Active {filteredJobs.length === 1 ? "Post" : "Posts"}
            </span>
          </div>

          {paginatedJobs.length > 0 ? (
            <div className="responsive-table-container">
              <table className="min-w-full divide-y divide-slate-200 text-left border-collapse">
                <thead className="bg-slate-50">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Sl. No.
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Department
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Start Date
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      End Date
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Description
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider text-center">
                      Link
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                  {paginatedJobs.map((job) => {
                    const dept = resolveDepartment(job.details);
                    return (
                      <tr key={job.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="px-5 py-4 whitespace-nowrap text-xs sm:text-sm font-bold text-slate-500">
                          {job.slNo}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap">
                          <span className="inline-block text-xs font-bold text-[#1E3A8A] bg-blue-50 border border-blue-200/80 px-2.5 py-1 rounded-lg">
                            {dept}
                          </span>
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-xs sm:text-sm text-slate-700 font-semibold">
                          {job.startDate}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-xs sm:text-sm text-emerald-700 font-bold">
                          {job.endDate}
                        </td>
                        <td className="px-5 py-4 text-xs sm:text-sm font-semibold text-slate-800 leading-snug min-w-[260px]">
                          {job.details}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-center">
                          {job.link ? (
                            <a
                              href={job.link}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-[#1E3A8A] hover:bg-[#0B192C] px-4 py-2 rounded-xl transition-colors cursor-pointer"
                            >
                              <span>Apply</span>
                              <ExternalLink size={12} />
                            </a>
                          ) : (
                            <span className="inline-block text-[11px] font-bold text-slate-500 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg">
                              Notice Board
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center space-y-3">
              <p className="text-sm font-bold text-slate-700">
                No recruitment notifications match your search.
              </p>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                  className="text-xs font-bold text-[#1E3A8A] hover:text-amber-600 underline cursor-pointer"
                >
                  Clear search filter
                </button>
              )}
            </div>
          )}

          {/* Pagination Footer */}
          {totalPages > 1 && (
            <div className="p-4 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-600">
              <span>
                Showing Page {currentPage} of {totalPages}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  className="p-2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                  aria-label="Previous page"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  className="p-2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                  aria-label="Next page"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Corporate & Placement Assistance Banner */}
        <div className="bg-[#0B192C] text-white rounded-2xl p-7 sm:p-10 border border-amber-400/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#FBBF24] font-display">
              Campus Placement &amp; Articleship Guidance Cell
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed text-left">
              Our placement desk coordinates directly with top-tier accounting firms, corporate recruiters, and administrative exam training circles for student recruitment.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 bg-amber-400/15 border border-amber-400/30 text-[#FBBF24] px-5 py-3 rounded-xl text-xs font-bold shrink-0">
            <CheckCircle2 size={17} />
            <span>Dedicated Placement Assistance</span>
          </div>
        </div>
      </div>
    </div>
  );
}
