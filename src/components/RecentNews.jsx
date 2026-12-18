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
    <div className="bg-slate-50 min-h-screen">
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
      <section className="bg-[#0B192C] text-white border-b border-amber-400/20 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#FBBF24] text-[11px] font-extrabold tracking-[0.2em] uppercase bg-amber-400/10 border border-amber-400/30 px-4 py-1.5 rounded-full">
              OFFICIAL NOTICE BOARD
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
              Recent News &amp; Announcements
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              Stay informed with official circulars, university exam timetables, academic masterclasses, and college announcements.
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
              placeholder="Search announcements, circulars, or timetables..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-11 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-[#1E3A8A] focus:bg-white transition-colors"
              aria-label="Search announcements"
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

        {/* Main Announcements List */}
        <div className="academic-card overflow-hidden">
          <div className="px-6 py-5 bg-[#0B192C] text-white flex flex-wrap items-center justify-between gap-3 border-b border-amber-400/20">
            <div className="flex items-center gap-3">
              <Megaphone size={20} className="text-[#FBBF24] shrink-0" />
              <h2 className="text-base sm:text-lg font-extrabold font-display">
                Official College Announcements
              </h2>
            </div>
            <span className="text-xs bg-amber-400/15 text-[#FBBF24] px-3 py-1 rounded-full font-bold border border-amber-400/30">
              {filteredAnnouncements.length}{" "}
              {filteredAnnouncements.length === 1 ? "Notice" : "Total"}
            </span>
          </div>

          {paginatedAnnouncements.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {paginatedAnnouncements.map((ann) => (
                <div
                  key={ann.id}
                  className="p-5 sm:p-6 hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-700">
                      <Calendar size={14} className="text-[#F59E0B] shrink-0" />
                      <span>{ann.date}</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-800 leading-relaxed text-left">
                      {ann.details}
                    </p>
                  </div>

                  {ann.link ? (
                    ann.link.startsWith("http") ? (
                      <a
                        href={ann.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-[#1E3A8A] hover:bg-[#0B192C] px-4 py-2.5 rounded-xl transition-colors shrink-0 self-start sm:self-center min-h-[40px]"
                      >
                        <span>View Details</span>
                        <ExternalLink size={14} />
                      </a>
                    ) : (
                      <Link
                        to={ann.link}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B192C] bg-[#FBBF24] hover:bg-amber-300 px-4 py-2.5 rounded-xl transition-colors shrink-0 self-start sm:self-center min-h-[40px]"
                      >
                        <span>View Details</span>
                        <ArrowRight size={14} />
                      </Link>
                    )
                  ) : (
                    <span className="inline-block text-[11px] font-bold text-slate-500 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg shrink-0 self-start sm:self-center">
                      Campus Notice
                    </span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center space-y-3">
              <p className="text-sm font-bold text-slate-700">
                No announcements found matching your search.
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
      </div>
    </div>
  );
}
