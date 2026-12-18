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
    <div className="bg-[#F7F9FC] min-h-screen">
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
      <section className="bg-[#14213D] text-white border-b border-white/10 py-14 sm:py-20">
        <div className="container-site">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#13B8A6] text-xs font-mono font-medium uppercase tracking-wider bg-white/5 border border-white/15 px-3.5 py-1 rounded-full">
              Career &amp; Recruitment Desk
            </span>
            <h1 className="fluid-h1 text-white">
              Job Updates &amp; Recruitment Notifications
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              Latest alerts for KPSC, UPSC, Banking PO/Clerk, Railways, Karnataka State Police, and corporate campus drives.
            </p>
          </div>
        </div>
      </section>

      <div className="container-site py-10 sm:py-14 space-y-8">
        {/* Search Bar */}
        <div className="bg-[#FFFFFF] p-3.5 sm:p-4 rounded-[16px] border border-[#E5EAF1] shadow-[0_4px_20px_rgba(20,33,61,0.05)] max-w-2xl mx-auto">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#68758A] pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search job notifications, government boards, or vacancies..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="form-input pl-10 pr-10"
              aria-label="Search job updates"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#68758A] hover:text-[#14213D] cursor-pointer"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Job Updates Table Card */}
        <div className="academic-card overflow-hidden">
          <div className="px-6 py-5 bg-[#14213D] text-white flex flex-wrap items-center justify-between gap-3 border-b border-white/10">
            <div className="flex items-center gap-3">
              <Briefcase size={20} className="text-[#13B8A6] shrink-0" />
              <h2 className="text-base sm:text-lg font-bold font-display">
                Latest Recruitment Notifications
              </h2>
            </div>
            <span className="text-xs font-mono bg-white/10 text-slate-200 px-3 py-1 rounded-full font-medium border border-white/15">
              {filteredJobs.length} Active {filteredJobs.length === 1 ? "Post" : "Posts"}
            </span>
          </div>

          {paginatedJobs.length > 0 ? (
            <div className="responsive-table-container">
              <table className="min-w-full divide-y divide-[#E5EAF1] text-left border-collapse">
                <thead className="bg-[#F7F9FC]">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 text-[11px] font-mono font-medium text-[#68758A] uppercase tracking-wider">
                      Sl. No.
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-[11px] font-mono font-medium text-[#68758A] uppercase tracking-wider">
                      Department
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-[11px] font-mono font-medium text-[#68758A] uppercase tracking-wider">
                      Start Date
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-[11px] font-mono font-medium text-[#68758A] uppercase tracking-wider">
                      End Date
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-[11px] font-mono font-medium text-[#68758A] uppercase tracking-wider">
                      Description
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-[11px] font-mono font-medium text-[#68758A] uppercase tracking-wider text-center">
                      Link
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-[#FFFFFF] divide-y divide-[#E5EAF1]">
                  {paginatedJobs.map((job) => {
                    const dept = resolveDepartment(job.details);
                    return (
                      <tr key={job.id} className="hover:bg-[#F7F9FC] transition-colors">
                        <td className="px-5 py-4 whitespace-nowrap text-xs sm:text-sm font-mono font-medium text-[#68758A]">
                          {job.slNo}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap">
                          <span className="inline-block text-xs font-semibold text-[#3157D5] bg-[#F7F9FC] border border-[#E5EAF1] px-2.5 py-1 rounded-[8px]">
                            {dept}
                          </span>
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-xs sm:text-sm text-[#475569] font-medium">
                          {job.startDate}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-xs sm:text-sm text-[#13B8A6] font-semibold">
                          {job.endDate}
                        </td>
                        <td className="px-5 py-4 text-xs sm:text-sm font-medium text-[#202B3C] leading-snug min-w-[260px]">
                          {job.details}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-center">
                          {job.link ? (
                            <a
                              href={job.link}
                              target="_blank"
                              rel="noreferrer"
                              className="btn-primary text-xs py-2 px-4 min-h-[38px]"
                            >
                              <span>Apply</span>
                              <ExternalLink size={12} />
                            </a>
                          ) : (
                            <span className="inline-block text-[11px] font-mono font-medium text-[#68758A] bg-[#F7F9FC] border border-[#E5EAF1] px-3 py-1.5 rounded-[8px]">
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
              <p className="text-sm font-semibold text-[#14213D]">
                No recruitment notifications match your search.
              </p>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                  className="text-xs font-semibold text-[#3157D5] hover:text-[#2546B8] underline cursor-pointer"
                >
                  Clear search filter
                </button>
              )}
            </div>
          )}

          {/* Pagination Footer */}
          {totalPages > 1 && (
            <div className="p-4 bg-[#F7F9FC] border-t border-[#E5EAF1] flex items-center justify-between text-xs text-[#475569]">
              <span>
                Showing Page {currentPage} of {totalPages}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  className="p-2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-[8px] border border-[#E5EAF1] bg-[#FFFFFF] hover:bg-[#F1F5F9] disabled:opacity-40 cursor-pointer"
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
                  className="p-2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-[8px] border border-[#E5EAF1] bg-[#FFFFFF] hover:bg-[#F1F5F9] disabled:opacity-40 cursor-pointer"
                  aria-label="Next page"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Corporate & Placement Assistance Banner */}
        <div className="bg-[#14213D] text-white rounded-[22px] p-7 sm:p-10 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="fluid-h3 text-white">
              Campus Placement &amp; Articleship Guidance Cell
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed text-left">
              Our placement desk coordinates directly with top-tier accounting firms, corporate recruiters, and administrative exam training circles for student recruitment.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-[#13B8A6] px-5 py-3 rounded-[10px] text-xs font-semibold shrink-0">
            <CheckCircle2 size={17} />
            <span>Dedicated Placement Assistance</span>
          </div>
        </div>
      </div>
    </div>
  );
}
