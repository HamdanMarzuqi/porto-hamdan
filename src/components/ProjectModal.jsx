import { useState, useEffect, useRef } from "react";
import { FiX, FiChevronLeft, FiChevronRight, FiGithub, FiCheckCircle, FiExternalLink } from "react-icons/fi";

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const ProjectModal = ({ project, onClose, initialIndex = 0, t }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  // Fallback ke project.gambar jika galeri kosong
  const images = project?.galeri && project.galeri.length > 0 ? project.galeri : [project?.gambar];

  const maxIndex = Math.max(images.length - 1, 0);
  const displayedIndex = Math.min(Math.max(currentIndex, 0), maxIndex);

  // Lock body scroll & restore focus saat modal dibuka/ditutup
  useEffect(() => {
    if (!project) return;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      if (previousFocus && typeof previousFocus.focus === "function") {
        previousFocus.focus();
      }
    };
  }, [project]);

  // Keyboard navigation, focus trap & escape listener
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => (prev <= 0 ? images.length - 1 : prev - 1));
      } else if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev >= images.length - 1 ? 0 : prev + 1));
      } else if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR));
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, images.length, onClose]);

  if (!project) return null;

  const handlePrev = (e) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  // Touch Swipe Gesture Handlers untuk HP / Smartphone
  const minSwipeDistance = 40;

  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 md:p-8 bg-ink-950/90 backdrop-blur-md animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-[calc(100vw-1rem)] sm:max-w-7xl bg-ink-900 border border-ink-800 rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[95vh] sm:max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-ink-800 bg-ink-950/60">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <h2 id="modal-title" className="font-display font-bold text-base sm:text-lg text-ink-50 truncate">
              {project.nama}
            </h2>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {project.links?.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 bg-accent-500/10 border border-accent-500/40 text-accent-400 hover:bg-accent-500/20 rounded-md font-mono text-[10px] sm:text-[11px] uppercase tracking-wider transition-all"
                aria-label="Open live demo"
              >
                <FiExternalLink size={13} />
                <span>{t.modal.liveDemo}</span>
              </a>
            )}
            {project.links?.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 sm:p-2 text-ink-400 hover:text-accent-400 transition-colors"
                aria-label="View on GitHub"
              >
                <FiGithub size={18} />
              </a>
            )}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="p-1.5 sm:p-2 text-ink-400 hover:text-ink-50 hover:bg-ink-800 rounded-lg transition-colors cursor-pointer"
              aria-label={t.modal.close}
            >
              <FiX size={20} />
            </button>
          </div>
        </div>

        {/* Modal Main Body: 2-column layout (gallery left, info right) */}
        <div className="flex-1 overflow-y-auto lg:overflow-hidden flex flex-col lg:flex-row min-h-0">
          {/* LEFT: Gallery Column */}
          <div className="w-full lg:w-[66%] lg:border-r border-ink-800 flex flex-col min-h-0 lg:overflow-hidden p-3 sm:p-6 gap-3 sm:gap-4">
            {/* Main Image Lightbox Viewer dengan Touch Swipe Gesture */}
            <div
              className="relative aspect-[4/3] lg:aspect-auto w-full bg-ink-950 rounded-lg border border-ink-800 overflow-hidden flex items-center justify-center group touch-pan-y shrink-0 lg:shrink lg:flex-1 lg:min-h-0"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
            <img
              src={images[displayedIndex]}
              alt={`${project.nama} screenshot ${displayedIndex + 1}`}
              className="w-full h-full object-contain select-none transition-all duration-300 pointer-events-none"
            />

            {/* Navigation Buttons (Only if multiple images) */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-ink-950/80 border border-ink-700 text-ink-100 hover:text-accent-400 hover:border-accent-500/50 transition-all opacity-80 hover:opacity-100 backdrop-blur-sm cursor-pointer"
                  aria-label={t.modal.previous}
                >
                  <FiChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-ink-950/80 border border-ink-700 text-ink-100 hover:text-accent-400 hover:border-accent-500/50 transition-all opacity-80 hover:opacity-100 backdrop-blur-sm cursor-pointer"
                  aria-label={t.modal.next}
                >
                  <FiChevronRight size={20} />
                </button>
              </>
            )}

            {/* Counter Badge */}
            <div className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 px-2.5 py-0.5 sm:px-3 sm:py-1 bg-ink-950/80 backdrop-blur-sm border border-ink-800 rounded font-mono text-[11px] sm:text-xs text-ink-300">
              {displayedIndex + 1} / {images.length}
            </div>
          </div>

          {/* Thumbnails Row (if multiple images) */}
          {images.length > 1 && (
            <div className="shrink-0 flex items-center gap-2.5 overflow-x-auto pb-1.5 scrollbar-thin">
              {images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`${project.nama} screenshot ${idx + 1}`}
                  aria-current={idx === displayedIndex ? "true" : undefined}
                  className={`relative shrink-0 w-12 h-9 sm:w-14 sm:h-10 rounded-md overflow-hidden border-2 transition-all cursor-pointer ${
                    idx === displayedIndex
                      ? "border-accent-400 scale-105 shadow-md shadow-accent-500/20 opacity-100"
                      : "border-ink-800 opacity-50 hover:opacity-100 hover:border-ink-600"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
          </div>

          {/* RIGHT: Info Column (scrollable independently) */}
          <div className="w-full lg:w-[34%] flex flex-col min-h-0 overflow-visible lg:overflow-y-auto border-t lg:border-t-0 border-ink-800 p-3 sm:p-6 space-y-4">
            {/* Project Info & Impact Details */}
            <div className="space-y-4">
              <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent-500 mb-1">
                {project.role}
              </p>
              <p className="text-sm text-ink-300 leading-relaxed">{project.desk}</p>
            </div>

            {project.impact && project.impact.length > 0 && (
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-ink-400 mb-2">
                  {t.modal.highlights}
                </h4>
                <ul className="space-y-2">{project.impact.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-ink-300 bg-ink-950/40 p-2.5 rounded border border-ink-800/50">
                      <FiCheckCircle className="text-accent-400 shrink-0 mt-0.5" size={13} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Stack Tags */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {project.stack?.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-300 border border-ink-800 rounded bg-ink-950/60"
                >
                  {tech}
                </span>
              ))}
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
