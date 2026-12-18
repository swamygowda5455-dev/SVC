import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Megaphone,
  Search,
  Calendar,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  X,
  ArrowRight
} from "lucide-react";
import SEO from "./SEO.jsx";

export default function RecentNews({ newsAndAnnouncements }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  const announcements = newsAndAnnouncements?.announcements || [];

  const filteredAnnouncements = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return announcements;
    return announcements.filter(
      (ann) =>
        ann.details.toLowerCase().includes(q) ||
        ann.date.toLowerCase().includes(q)
    );
  }, [announcements, searchQuery]);

  const totalPages = Math.ceil(filteredAnnouncements.length / pageSize) || 1;

  const paginatedAnnouncements = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredAnnouncements.slice(start, start + pageSize);
  }, [filteredAnnouncements, currentPage]);

  return (
    <div className="bg-[#F7F9FC] min-h-screen">
      <SEO
        title="Recent News, Circulars & Announcements | Sri Vidya Chetana Degree College"
        description="Official notice board of Sri Vidya Chetana Degree College. Bengaluru North University exam timetables, academic circulars, seminar notifications, and campus events."
        canonical="https://srividyachetana.in/recent-news"
        breadcrumbs={[
          { name: "Home", url: "https://srividyachetana.in/" },
          { name: "Recent News", url: "https://srividyachetana.in/recent-news" }
        ]}
      />

      {/* Hero Header */}
      <section className="bg-[#14213D] text-white border-b border-white/10 py-14 sm:py-20">
        <div className="container-site">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#13B8A6] text-xs font-mono font-medium uppercase tracking-wider bg-white/5 border border-white/15 px-3.5 py-1 rounded-full">
              Official Notice Board
            </span>
            <h1 className="fluid-h1 text-white">Recent News &amp; Announcements</h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              Stay informed with official circulars, university exam timetables, academic masterclasses, and college announcements.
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
              placeholder="Search announcements, circulars, or timetables..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="form-input pl-10 pr-10"
              aria-label="Search announcements"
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

        {/* Main Announcements List */}
        <div className="academic-card overflow-hidden">
          <div className="px-6 py-5 bg-[#14213D] text-white flex flex-wrap items-center justify-between gap-3 border-b border-white/10">
            <div className="flex items-center gap-3">
              <Megaphone size={20} className="text-[#13B8A6] shrink-0" />
              <h2 className="text-base sm:text-lg font-bold font-display">
                Official College Announcements
              </h2>
            </div>
            <span className="text-xs font-mono bg-white/10 text-slate-200 px-3 py-1 rounded-full font-medium border border-white/15">
              {filteredAnnouncements.length}{" "}
              {filteredAnnouncements.length === 1 ? "Notice" : "Total"}
            </span>
          </div>

          {paginatedAnnouncements.length > 0 ? (
            <div className="divide-y divide-[#E5EAF1]">
              {paginatedAnnouncements.map((ann) => (
                <div
                  key={ann.id}
                  className="p-5 sm:p-6 hover:bg-[#F7F9FC] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 text-xs font-mono font-medium text-[#13B8A6]">
                      <Calendar size={14} className="shrink-0" />
                      <span>{ann.date}</span>
                    </div>
                    <p className="text-sm font-medium text-[#202B3C] leading-relaxed text-left">
                      {ann.details}
                    </p>
                  </div>

                  {ann.link ? (
                    ann.link.startsWith("http") ? (
                      <a
                        href={ann.link}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary text-xs py-2.5 px-4 shrink-0 self-start sm:self-center"
                      >
                        <span>View Details</span>
                        <ExternalLink size={14} />
                      </a>
                    ) : (
                      <Link
                        to={ann.link}
                        className="btn-primary text-xs py-2.5 px-4 shrink-0 self-start sm:self-center"
                      >
                        <span>View Details</span>
                        <ArrowRight size={14} />
                      </Link>
                    )
                  ) : (
                    <span className="inline-block text-[11px] font-mono font-medium text-[#68758A] bg-[#F7F9FC] border border-[#E5EAF1] px-3 py-1.5 rounded-[8px] shrink-0 self-start sm:self-center">
                      Campus Notice
                    </span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center space-y-3">
              <p className="text-sm font-semibold text-[#14213D]">
                No announcements found matching your search.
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
      </div>
    </div>
  );
}
