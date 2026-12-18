import React, { useState, useEffect } from "react";
import { Eye, ChevronLeft, ChevronRight, X } from "lucide-react";
import SEO from "./SEO.jsx";

export default function Gallery({ gallery = [] }) {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filters = [
    "All",
    "Campus",
    "Laboratories",
    "Cultural Activities",
    "Sports",
    "Events"
  ];

  const filteredGallery =
    selectedFilter === "All"
      ? gallery
      : gallery.filter((item) => item.category === selectedFilter);

  const handlePrev = (e) => {
    if (e) e.stopPropagation();
    setLightboxIndex((prev) =>
      prev === 0 ? filteredGallery.length - 1 : prev - 1
    );
  };

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    setLightboxIndex((prev) =>
      prev === filteredGallery.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === 0 ? filteredGallery.length - 1 : prev - 1
        );
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === filteredGallery.length - 1 ? 0 : prev + 1
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredGallery.length]);

  return (
    <section id="gallery" className="bg-slate-50 min-h-screen scroll-mt-10">
      <SEO
        title="Campus Photo Gallery | Sri Vidya Chetana Degree College"
        description="View photos of our campus, smart classrooms, CBT computer lab, science laboratories, library, cultural events, and sports meets at Sri Vidya Chetana Degree College."
        canonical="https://srividyachetana.in/gallery"
        breadcrumbs={[
          { name: "Home", url: "https://srividyachetana.in/" },
          { name: "Gallery", url: "https://srividyachetana.in/gallery" }
        ]}
      />

      {/* Hero Header */}
      <div className="bg-[#0B192C] text-white border-b border-amber-400/20 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-[#FBBF24] text-[11px] font-extrabold tracking-[0.2em] uppercase bg-amber-400/10 border border-amber-400/30 px-4 py-1.5 rounded-full">
              EXPLORE OUR CAMPUS
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
              Our Campus Gallery
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
              Highlights from our campus infrastructure, computer and CBT mock testing labs, library, cultural fests, and academic events.
            </p>
            <div className="w-16 h-1 bg-[#FBBF24] mx-auto rounded-full" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <p className="text-xs sm:text-sm font-semibold text-slate-600">
            Showing <span className="font-extrabold text-[#1E3A8A]">{filteredGallery.length}</span>{" "}
            {filteredGallery.length === 1 ? "photograph" : "photographs"}
          </p>

          <div className="flex overflow-x-auto scrollbar-none items-center gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 shadow-xs max-w-full shrink-0">
            {filters.map((filter) => (
              <button
                type="button"
                id={`gallery-filter-${filter.toLowerCase().replace(/\s+/g, "-")}`}
                key={filter}
                onClick={() => {
                  setSelectedFilter(filter);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[38px] ${
                  selectedFilter === filter
                    ? "bg-[#1E3A8A] text-[#FBBF24] shadow-xs"
                    : "text-slate-600 hover:text-[#1E3A8A] hover:bg-slate-50"
                }`}
              >
                {filter.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredGallery.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredGallery.map((item, index) => (
              <button
                type="button"
                id={`gallery-item-${item.id}`}
                key={item.id}
                onClick={() => setLightboxIndex(index)}
                className="academic-card overflow-hidden flex flex-col text-left group cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-[#0B192C]/90 text-[#FBBF24] text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-lg border border-amber-400/30">
                    {item.category}
                  </span>
                  <div className="absolute inset-0 bg-[#0B192C]/35 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 bg-white text-[#1E3A8A] text-xs font-bold px-3.5 py-2 rounded-xl shadow-md">
                      <Eye size={14} />
                      <span>Preview</span>
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-grow flex items-center justify-between gap-3">
                  <h2 className="text-sm sm:text-base font-bold text-[#1E3A8A] font-display leading-snug group-hover:text-amber-600 transition-colors">
                    {item.title}
                  </h2>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="academic-card p-12 text-center text-slate-600 text-sm">
            No photographs found in this category.
          </div>
        )}

        {/* Lightbox Modal */}
        {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-4 select-none"
            role="dialog"
            aria-modal="true"
            aria-label={filteredGallery[lightboxIndex].title}
          >
            <div
              className="absolute inset-0"
              onClick={() => setLightboxIndex(null)}
            />

            <button
              type="button"
              id="close-gallery-lightbox"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-full border border-white/20 transition-colors cursor-pointer z-20"
              aria-label="Close Lightbox"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              id="gallery-lightbox-prev"
              onClick={handlePrev}
              className="absolute left-3 sm:left-5 w-11 h-11 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-full border border-white/15 cursor-pointer z-20"
              aria-label="Previous Image"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center z-10 pointer-events-none px-8 sm:px-12">
              <img
                src={filteredGallery[lightboxIndex].image}
                alt={filteredGallery[lightboxIndex].title}
                referrerPolicy="no-referrer"
                className="max-h-[65vh] w-auto max-w-full object-contain rounded-xl shadow-2xl border border-white/10"
              />

              <div className="mt-4 text-center space-y-1">
                <span className="text-[11px] tracking-widest font-bold text-[#FBBF24] uppercase block">
                  {filteredGallery[lightboxIndex].category}
                </span>
                <h3 className="text-white text-base sm:text-lg font-bold font-display">
                  {filteredGallery[lightboxIndex].title}
                </h3>
                <p className="text-slate-400 text-xs font-mono">
                  Image {lightboxIndex + 1} of {filteredGallery.length}
                </p>
              </div>
            </div>

            <button
              type="button"
              id="gallery-lightbox-next"
              onClick={handleNext}
              className="absolute right-3 sm:right-5 w-11 h-11 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-full border border-white/15 cursor-pointer z-20"
              aria-label="Next Image"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
