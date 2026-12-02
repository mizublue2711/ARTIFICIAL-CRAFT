import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { ShowcaseProject } from '@/types/showcase';
import { useTranslation } from '@/context/useLanguage';
import { itemFadeUpVariants } from '@/components/motion/ScrollDirectorSection';
import { KeepsakeBannerSuiteWrapper } from '@/components/showcase/KeepsakeBannerSuiteWrapper';
import { ShowcaseLaptopViewport } from '@/components/showcase/ShowcaseLaptopViewport';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  CheckCircle2,
  ExternalLink,
  Maximize2,
  Play,
  Sparkles,
  X,
} from 'lucide-react';

interface ShowcaseProjectCardProps {
  project: ShowcaseProject;
  index: number;
}

export const ShowcaseProjectCard: React.FC<ShowcaseProjectCardProps> = ({ project, index }) => {
  const { t } = useTranslation();

  // Combine media list for interactive preview
  const allImages = [project.media.heroBannerUrl, ...project.media.featureImages].filter(Boolean);
  const [activeMedia, setActiveMedia] = useState<{
    type: 'youtube' | 'image';
    url: string;
    index: number;
  }>({
    type: project.media.youtubeEmbedUrl ? 'youtube' : 'image',
    url: project.media.youtubeEmbedUrl || allImages[0] || '',
    index: 0,
  });
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const galleryItems = project.gallery ?? [];

  useEffect(() => {
    if (lightboxIndex === null || galleryItems.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % galleryItems.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, galleryItems.length]);

  // Pull localized content from showcase dictionary if available
  const showcaseI18n = t.showcase;
  const projectI18n = showcaseI18n?.projects?.[project.id];

  const title = projectI18n?.title || project.title;
  const about = projectI18n?.about || project.about;
  const impressiveMetric = projectI18n?.impressiveMetric || project.impressiveMetric;
  const contextObstacle = projectI18n?.contextObstacle || project.contextObstacle;
  const technicalObstacle = projectI18n?.technicalObstacle || project.technicalObstacle;
  const coreSolution = projectI18n?.coreSolution || project.coreSolution;
  const strategicAngle = projectI18n?.behindTheScenes?.strategicAngle || project.behindTheScenes.strategicAngle;
  const technicalAngle = projectI18n?.behindTheScenes?.technicalAngle || project.behindTheScenes.technicalAngle;
  const deliverableAngle = projectI18n?.behindTheScenes?.deliverableAngle || project.behindTheScenes.deliverableAngle;

  const formattedIndex = String(index + 1).padStart(2, '0');

  return (
    <article
      id={`showcase-${project.id}`}
      className="relative w-full border border-[#27272A] bg-[#09090B] font-mono rounded-none transition-all duration-300 hover:border-zinc-600 mb-12"
    >
      {/* Top Telemetry Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 border-b border-[#27272A] bg-[#0c0c12]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="type-telemetry-tag font-bold">
            [ {formattedIndex} // SHOWCASE ]
          </span>
          <span className="type-node-meta text-zinc-500">
            DATE: {project.dateText}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="type-node-meta px-2 py-0.5 border border-zinc-800 bg-zinc-950 uppercase"
              >
                {tag.replace(/-/g, ' ')}
              </span>
            ))}
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-2.5 py-0.5 border border-[#10B981]/40 bg-[#10B981]/10 type-telemetry-tag text-[#10B981] font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping" />
          <span>{showcaseI18n?.badgeOperational || '[ STATUS: OPERATIONAL ]'}</span>
        </div>
      </div>

      {/* Main 2-Column Responsive Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative p-6 lg:p-8">
        {/* Left Column (5 Cols): 6-Point Project Debrief */}
        <div className="lg:col-span-5 space-y-6">
          {/* Title & About Overview */}
          <div>
            <motion.h3 variants={itemFadeUpVariants} className="type-card-title mb-3">
              {title}
            </motion.h3>
            <motion.p variants={itemFadeUpVariants} className="type-body-narrative">
              {about}
            </motion.p>
          </div>

          {/* Impressive Metric Banner */}
          <div className="p-3.5 border border-[#5322FF]/40 bg-[#5322FF]/10">
            <div className="flex items-center gap-2 type-telemetry-tag font-bold mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{showcaseI18n?.metricLabel || 'KEY MILESTONE'}</span>
            </div>
            <p className="type-body-narrative text-zinc-200">
              {impressiveMetric}
            </p>
          </div>

          {/* 3 Core Debrief Boxes */}
          <div className="space-y-4">
            {/* Point 1: Context & Problem */}
            <div className="border border-zinc-800/80 bg-zinc-950/60 p-4 transition-colors hover:border-zinc-700">
              <div className="flex items-center gap-2 type-telemetry-tag font-bold mb-2">
                <Compass className="w-4 h-4 text-[#00E5FF] shrink-0" />
                <span>{showcaseI18n?.contextObstacle || 'Context & Challenge'}</span>
              </div>
              <div
                className="type-body-narrative"
                dangerouslySetInnerHTML={{ __html: contextObstacle }}
              />
            </div>

            {/* Point 2: Technical Hurdle */}
            <div className="border border-zinc-800/80 bg-zinc-950/60 p-4 transition-colors hover:border-zinc-700">
              <div className="flex items-center gap-2 type-telemetry-tag font-bold text-[#5322FF] mb-2">
                <Cpu className="w-4 h-4 text-[#5322FF] shrink-0" />
                <span>{showcaseI18n?.technicalObstacle || 'Technical Hurdle'}</span>
              </div>
              <div
                className="type-body-narrative"
                dangerouslySetInnerHTML={{ __html: technicalObstacle }}
              />
            </div>

            {/* Point 3: Core Solution */}
            <div className="border border-zinc-800/80 bg-zinc-950/60 p-4 transition-colors hover:border-zinc-700">
              <div className="flex items-center gap-2 type-telemetry-tag font-bold text-[#10B981] mb-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>{showcaseI18n?.coreSolution || 'Core Solution'}</span>
              </div>
              <div
                className="type-body-narrative"
                dangerouslySetInnerHTML={{ __html: coreSolution }}
              />
            </div>
          </div>

          {/* 3 Behind-The-Scenes Pillars */}
          <div className="border border-zinc-800 bg-[#06060c] p-4">
            <div className="type-telemetry-tag font-bold text-zinc-300 mb-3 pb-2 border-b border-zinc-800">
              {showcaseI18n?.behindTheScenes || '3 Behind-The-Scenes Pillars'}
            </div>
            <div className="space-y-3">
              <div>
                <span className="type-telemetry-tag font-bold block mb-1">
                  [01] {showcaseI18n?.strategy || 'Strategy'}:
                </span>
                <p className="type-body-narrative">
                  {strategicAngle}
                </p>
              </div>
              <div>
                <span className="type-telemetry-tag text-[#5322FF] font-bold block mb-1">
                  [02] {showcaseI18n?.execution || 'Execution'}:
                </span>
                <p className="type-body-narrative">
                  {technicalAngle}
                </p>
              </div>
              <div>
                <span className="type-telemetry-tag text-[#10B981] font-bold block mb-1">
                  [03] {showcaseI18n?.impact || 'Impact'}:
                </span>
                <p className="type-body-narrative">
                  {deliverableAngle}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (7 Cols): Interactive Media Stage (Sticky) */}
        <div className="lg:col-span-7 lg:sticky lg:top-28 self-start flex flex-col space-y-4">
          {project.bannerSuiteConfig ? (
            <KeepsakeBannerSuiteWrapper config={project.bannerSuiteConfig} />
          ) : (
            <>
              {/* Top Section (Hero 3D Stage): 3D MacBook Pro Video Viewport */}
              {project.videoSrc && (
                <ShowcaseLaptopViewport videoSrc={project.videoSrc} title={title} />
              )}

              {/* Blueprint Quad-Grid (4-Column Responsive Gallery) */}
              {galleryItems.length > 0 ? (
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center justify-between px-3 py-1.5 border border-zinc-800 bg-zinc-950/80">
                    <span className="type-telemetry-tag text-[#00E5FF] font-bold">
                      [ BLUEPRINT QUAD-GRID // {String(galleryItems.length).padStart(2, '0')} ASSETS ]
                    </span>
                    <span className="type-node-meta text-zinc-500">
                      CLICK TILE TO INSPECT
                    </span>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {galleryItems.map((item, gIdx) => (
                      <button
                        key={`${project.id}-gallery-${item.tag}`}
                        type="button"
                        onClick={() => setLightboxIndex(gIdx)}
                        className="group relative flex flex-col border border-zinc-800 bg-[#06070b] overflow-hidden text-left transition-all duration-300 hover:border-[#00E5FF] hover:shadow-[0_0_16px_rgba(0,229,255,0.2)] cursor-pointer"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                          <img
                            src={item.src}
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
                          <span className="absolute top-1.5 right-1.5 p-1 bg-black/75 border border-zinc-700 text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Maximize2 className="w-3 h-3 text-[#00E5FF]" />
                          </span>
                        </div>
                        <div className="p-2 border-t border-zinc-800/90 bg-[#09090d]">
                          <span className="block type-telemetry-tag text-[#00E5FF] font-bold leading-tight mb-0.5">
                            [ {item.tag} ]
                          </span>
                          <span className="block type-node-meta text-zinc-300 truncate">
                            {item.title}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                /* Secondary Section (Artwork & Blueprint Preview) */
                (allImages.length > 0 || project.media.youtubeEmbedUrl) && (
                <div className="flex flex-col space-y-4">
                  {project.videoSrc && (
                    <div className="flex items-center justify-between px-3 py-1.5 border border-zinc-800 bg-zinc-950/80">
                      <span className="type-telemetry-tag text-[#00E5FF] font-bold">
                        [ STATIC ASSET / 2D BLUEPRINT ]
                      </span>
                      <span className="type-node-meta text-zinc-500">
                        {allImages.length} {allImages.length === 1 ? 'ASSET' : 'ASSETS'}
                      </span>
                    </div>
                  )}

                  {/* Primary Interactive Stage Viewport */}
                  <div className="relative aspect-video w-full bg-black border border-zinc-800 overflow-hidden flex items-center justify-center">
                {/* Subtle Cybernetic CAD Background Grid (Behind Image at z-0) */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-20 z-0"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #00E5FF 1px, transparent 1px), linear-gradient(to bottom, #00E5FF 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                  }}
                />

                {activeMedia.type === 'youtube' ? (
                  <iframe
                    src={activeMedia.url}
                    title={`${title} Video Preview`}
                    className="relative z-10 w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <img
                    src={activeMedia.url}
                    alt={`${title} Preview`}
                    className="relative z-10 w-full h-full object-contain transition-transform duration-500 hover:scale-[1.02]"
                    loading="lazy"
                  />
                )}

                {/* Image Counter Overlay */}
                <div className="absolute top-2 right-2 pointer-events-none type-telemetry-tag font-bold bg-black/80 px-2.5 py-0.5 border border-zinc-800 z-20">
                  {activeMedia.type === 'youtube'
                    ? '[ VIDEO DEMO ]'
                    : `[ ${activeMedia.index + 1} / ${allImages.length} ]`}
                </div>

                {/* Viewport HUD Watermark */}
                <div className="absolute bottom-2 left-2 pointer-events-none type-telemetry-tag text-zinc-400 bg-black/80 px-2 py-0.5 border border-zinc-800 z-20">
                  STAGE // {activeMedia.type === 'youtube' ? 'YOUTUBE_STREAM' : `PBR_TEXTURE_${activeMedia.index + 1}`}
                </div>
              </div>

              {/* Interactive Thumbnails Rail */}
              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-zinc-800/80">
                {/* Optional YouTube Video Tab */}
                {project.media.youtubeEmbedUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveMedia({
                        type: 'youtube',
                        url: project.media.youtubeEmbedUrl!,
                        index: -1,
                      })
                    }
                    className={`relative px-3 py-2 type-telemetry-tag font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                      activeMedia.type === 'youtube'
                        ? 'border-[#00E5FF] bg-[#00E5FF]/20 text-[#00E5FF] shadow-[0_0_10px_rgba(0,229,255,0.3)]'
                        : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-600 hover:text-white'
                    }`}
                  >
                    <Play className="w-3 h-3 text-[#00E5FF]" />
                    <span>VIDEO DEMO</span>
                  </button>
                )}

                {/* Image Thumbnails */}
                {allImages.map((imgUrl, imgIdx) => {
                  const isActive = activeMedia.type === 'image' && activeMedia.url === imgUrl;
                  return (
                    <button
                      key={`${project.id}-thumb-${imgIdx}`}
                      type="button"
                      onClick={() =>
                        setActiveMedia({
                          type: 'image',
                          url: imgUrl,
                          index: imgIdx,
                        })
                      }
                      className={`relative w-16 h-12 border overflow-hidden transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#00E5FF] shadow-[0_0_10px_rgba(0,229,255,0.4)] scale-105 z-10'
                          : 'border-zinc-800 opacity-60 hover:opacity-100 hover:border-zinc-600'
                      }`}
                      aria-label={`Select media thumbnail ${imgIdx + 1}`}
                    >
                      <img
                        src={imgUrl}
                        alt={`Thumbnail ${imgIdx + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </button>
                  );
                })}
                  </div>
                </div>
                )
              )}
            </>
          )}

          {/* Docked Sticky Primary CTA Button: 45° Chisel Cut Corner */}
          <a
            href={project.links.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 w-full py-3.5 bg-[#00E5FF] hover:bg-white type-telemetry-tag font-bold text-black transition-all duration-300 shadow-[0_0_20px_rgba(0,229,255,0.4)] [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)] group cursor-pointer"
          >
            <span>{project.ctaLabel || showcaseI18n?.launchLiveApp || 'Launch 3D WebApp ↗'}</span>
            <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>

      {/* Portaled Blueprint Quad-Grid Lightbox */}
      {lightboxIndex !== null &&
        galleryItems[lightboxIndex] &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={galleryItems[lightboxIndex].title}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 font-mono"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full border border-zinc-700 bg-[#09090B] shadow-[0_0_50px_rgba(0,229,255,0.18)]"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-[#0c0c12]">
                <div className="flex items-center gap-3">
                  <span className="type-telemetry-tag text-[#00E5FF] font-bold">
                    [ {galleryItems[lightboxIndex].tag} ]
                  </span>
                  <span className="type-node-meta text-zinc-200 font-semibold">
                    {galleryItems[lightboxIndex].title}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="type-node-meta text-zinc-500 mr-2">
                    {lightboxIndex + 1} / {galleryItems.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close blueprint preview"
                    className="p-1.5 border border-zinc-800 text-zinc-400 hover:text-white hover:border-[#00E5FF] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="relative bg-black flex items-center justify-center max-h-[75vh] overflow-hidden">
                <img
                  src={galleryItems[lightboxIndex].src}
                  alt={galleryItems[lightboxIndex].title}
                  className="max-h-[75vh] w-auto object-contain"
                />

                {galleryItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + galleryItems.length) % galleryItems.length
                        )
                      }
                      aria-label="Previous blueprint"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-black/80 border border-zinc-700 text-zinc-200 hover:border-[#00E5FF] hover:text-[#00E5FF] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % galleryItems.length)
                      }
                      aria-label="Next blueprint"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-black/80 border border-zinc-700 text-zinc-200 hover:border-[#00E5FF] hover:text-[#00E5FF] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </article>
  );
};

export default ShowcaseProjectCard;
