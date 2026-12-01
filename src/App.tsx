import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  Phone,
} from 'lucide-react';
import { SITE_CONFIG, type StageAnchor } from './data/siteConfig';
import { SIGNBOARD_PROJECTS, type SignboardProject } from './data/signboards';
import { SHOWCASE_SIX_SLOTS, type ShowcaseSlot } from './data/showcaseGallery';
import type { PartnerBrand } from './data/partners';
import { ExperienceCanvas } from './scene/ExperienceCanvas';
import {
  ScrollProgressNav,
  type ScrollProgressNavHandle,
} from './components/ScrollProgressNav';
import { PartnerMarquee } from './components/PartnerMarquee';
import { SignboardStripCarousel } from './components/SignboardStripCarousel';
import { SiteFooter } from './components/SiteFooter';
import { PreloaderSplash } from './components/PreloaderSplash';
import { ProjectModal } from './components/ProjectModal';
import { QuoteModal } from './components/QuoteModal';
import {
  clamp01,
  getStageFrom3DProgress,
  scrollState,
  type StageId,
} from './state/scrollStore';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const experienceSectionRef = useRef<HTMLElement>(null);
  const sixSectionRef = useRef<HTMLElement>(null);
  const stripSectionRef = useRef<HTMLElement>(null);
  const topBarRef = useRef<HTMLElement>(null);
  const stage1PanelRef = useRef<HTMLDivElement>(null);
  const stage2PanelRef = useRef<HTMLDivElement>(null);
  const scrollNavRef = useRef<ScrollProgressNavHandle>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const stageRef = useRef<StageId>('brand');

  const [activeStage, setActiveStage] = useState<StageId>('brand');
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<SignboardProject | null>(null);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteProjectRef, setQuoteProjectRef] = useState<SignboardProject | null>(null);
  const [showPreloader, setShowPreloader] = useState(true);

  const isModalOpen = Boolean(selectedProject) || quoteModalOpen;
  const lockScroll = isModalOpen || showPreloader;

  // Khởi tạo Lenis + GSAP ScrollTrigger — cập nhật tiến độ trực tiếp qua DOM refs để tránh re-render React mỗi frame cuộn
  useEffect(() => {
    const expSection = experienceSectionRef.current;
    if (!expSection) return;

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', onLenisScroll);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    const applyVisualProgress = (p: number, stillIn3D: boolean) => {
      const s1Opacity = Math.max(0, Math.min(1, 1 - (p - 0.19) / 0.1));
      const s2Opacity = Math.max(0, Math.min(1, (p - 0.26) / 0.08));

      if (stage1PanelRef.current) {
        const el = stage1PanelRef.current;
        el.style.opacity = String(s1Opacity);
        el.style.transform = `translate3d(0, ${(1 - s1Opacity) * 18}px, 0)`;
        el.style.pointerEvents = s1Opacity > 0.35 ? 'auto' : 'none';
        el.setAttribute('aria-hidden', s1Opacity <= 0.1 ? 'true' : 'false');
      }

      if (stage2PanelRef.current) {
        const el = stage2PanelRef.current;
        el.style.opacity = String(s2Opacity);
        el.style.transform = `translate3d(0, ${(1 - s2Opacity) * 16}px, 0)`;
        el.style.pointerEvents = s2Opacity > 0.35 ? 'auto' : 'none';
        el.setAttribute('aria-hidden', s2Opacity <= 0.1 ? 'true' : 'false');
      }

      if (topBarRef.current) {
        topBarRef.current.classList.toggle('is-scrolled', !stillIn3D);
      }

      scrollNavRef.current?.updateProgress(p, stillIn3D);
    };

    applyVisualProgress(0, true);

    const trigger3D = ScrollTrigger.create({
      trigger: expSection,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = clamp01(self.progress);
        scrollState.progress = p;

        const expRect = expSection.getBoundingClientRect();
        const stillIn3D = expRect.bottom > window.innerHeight * 0.45;

        applyVisualProgress(p, stillIn3D);

        if (stillIn3D) {
          const st3d = getStageFrom3DProgress(p);
          scrollState.stage = st3d;
          if (stageRef.current !== st3d) {
            stageRef.current = st3d;
            setActiveStage(st3d);
          }
        }
      },
    });

    const sixTrigger = ScrollTrigger.create({
      trigger: sixSectionRef.current,
      start: 'top 52%',
      end: 'bottom 48%',
      onEnter: () => {
        stageRef.current = 'six-grid';
        setActiveStage('six-grid');
      },
      onEnterBack: () => {
        stageRef.current = 'six-grid';
        setActiveStage('six-grid');
      },
    });

    const stripTrigger = ScrollTrigger.create({
      trigger: stripSectionRef.current,
      start: 'top 55%',
      end: 'bottom bottom',
      onEnter: () => {
        stageRef.current = 'board-strip';
        setActiveStage('board-strip');
      },
      onEnterBack: () => {
        stageRef.current = 'board-strip';
        setActiveStage('board-strip');
      },
    });

    return () => {
      trigger3D.kill();
      sixTrigger.kill();
      stripTrigger.kill();
      gsap.ticker.remove(tickerCb);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (lockScroll) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [lockScroll]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      scrollState.targetMouseX = Math.max(-1, Math.min(1, nx));
      scrollState.targetMouseY = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      scrollState.targetMouseX = 0;
      scrollState.targetMouseY = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  const jumpTo3DProgress = useCallback((targetProgress: number) => {
    const expSection = experienceSectionRef.current;
    const lenis = lenisRef.current;
    if (!expSection) return;

    const max3DScroll = expSection.offsetHeight - window.innerHeight;
    const targetY = Math.max(0, Math.min(max3DScroll, max3DScroll * clamp01(targetProgress)));

    if (lenis) {
      lenis.scrollTo(targetY, { duration: 1.05 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  const jumpToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    const lenis = lenisRef.current;
    if (!el) return;

    if (lenis) {
      lenis.scrollTo(el, { offset: -74, duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectStage = useCallback(
    (stage: StageAnchor) => {
      if (stage.kind === '3d' && typeof stage.scrollTarget === 'number') {
        jumpTo3DProgress(stage.scrollTarget);
      } else if (stage.kind === 'section' && stage.sectionId) {
        jumpToSection(stage.sectionId);
      }
    },
    [jumpTo3DProgress, jumpToSection],
  );

  const jumpToProjectIndex = useCallback(
    (index: number) => {
      const total = SIGNBOARD_PROJECTS.length;
      const wrapped = ((index % total) + total) % total;
      const t = total > 1 ? wrapped / (total - 1) : 0;
      const targetProgress = 0.305 + t * 0.665;
      jumpTo3DProgress(targetProgress);
    },
    [jumpTo3DProgress],
  );

  const openQuoteModal = useCallback((project: SignboardProject | null = null) => {
    setSelectedProject(null);
    setQuoteProjectRef(project);
    setQuoteModalOpen(true);
  }, []);

  const handleSelectPartnerBrand = useCallback(
    (brand: PartnerBrand) => {
      if (!brand.projectId) return;
      const idx = SIGNBOARD_PROJECTS.findIndex((p) => p.id === brand.projectId);
      if (idx >= 0) {
        jumpToProjectIndex(idx);
      }
    },
    [jumpToProjectIndex],
  );

  const handleSelectSlot = useCallback(
    (slot: ShowcaseSlot) => {
      if (slot.linkedProject) {
        setSelectedProject(slot.linkedProject);
        return;
      }
      openQuoteModal(null);
    },
    [openQuoteModal],
  );

  const handlePreloaderComplete = useCallback(() => {
    setShowPreloader(false);
  }, []);

  const handleSelectProject = useCallback((project: SignboardProject) => {
    setSelectedProject(project);
  }, []);

  const handleActiveProjectChange = useCallback((idx: number) => {
    setActiveProjectIndex(idx);
  }, []);

  const currentProject = SIGNBOARD_PROJECTS[activeProjectIndex] ?? SIGNBOARD_PROJECTS[0];

  return (
    <div className="app-root">
      {showPreloader && <PreloaderSplash onComplete={handlePreloaderComplete} />}

      {/* Header cố định trên cùng */}
      <header ref={topBarRef} className="top-bar">
        <a
          href="#top"
          className="brand-lockup"
          onClick={(e) => {
            e.preventDefault();
            jumpTo3DProgress(0);
          }}
        >
          <img
            src={SITE_CONFIG.logoImage}
            alt="Logo Công ty TNHH Quảng Cáo Đăng Khoa"
            className="brand-lockup__logo"
          />
          <span className="brand-lockup__text">
            <strong>{SITE_CONFIG.companyName}</strong>
            <span>{SITE_CONFIG.tagline}</span>
          </span>
        </a>

        <div className="top-bar__actions">
          <a href={SITE_CONFIG.contact.hotlineHref} className="top-bar__phone">
            <Phone size={15} strokeWidth={1.8} aria-hidden="true" />
            <span>{SITE_CONFIG.contact.hotlineDisplay}</span>
          </a>
          <button
            type="button"
            className="btn-compact"
            onClick={() => openQuoteModal(null)}
          >
            <span>Nhận báo giá</span>
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* PHẦN TRẢI NGHIỆM 3D (0% - 100%) */}
      <section
        ref={experienceSectionRef}
        className="experience-section"
        id="top"
        aria-label="Không gian trình diễn 3D"
      >
        <div className="viewport-stage" id="hero-stage">
          <div className="studio-backdrop" aria-hidden="true" />

          {/* Chỉ nạp 8 texture vòng bảng hiệu sau khi Preloader xong để Preloader chạy mượt 60fps */}
          <ExperienceCanvas
            enableRing={!showPreloader}
            onSelectProject={handleSelectProject}
            onActiveProjectChange={handleActiveProjectChange}
          />

          <div className="hud-layer">
            <div ref={stage1PanelRef} className="stage-panel stage-panel--brand">
              <h1 className="brand-headline">{SITE_CONFIG.companyName}</h1>
              <p className="brand-summary">{SITE_CONFIG.heroDescription}</p>
              <div className="brand-actions">
                <button
                  type="button"
                  id="hero-explore-cta"
                  className="btn-primary"
                  onClick={() => jumpTo3DProgress(0.38)}
                >
                  <span>Xem vòng công trình 3D</span>
                  <ArrowDown size={16} strokeWidth={2} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => openQuoteModal(null)}
                >
                  Tư vấn thiết kế miễn phí
                </button>
              </div>
            </div>

            <div
              ref={stage2PanelRef}
              className="stage-panel stage-panel--showcase"
              style={{ opacity: 0, pointerEvents: 'none' }}
              aria-hidden="true"
            >
              <div className="showcase-dock">
                <div className="showcase-dock__info">
                  <span className="showcase-dock__counter">
                    Công trình {activeProjectIndex + 1} / {SIGNBOARD_PROJECTS.length} ·{' '}
                    {currentProject.category}
                  </span>
                  <h2 className="showcase-dock__title">{currentProject.client}</h2>
                  <p className="showcase-dock__materials">{currentProject.materials}</p>
                </div>

                <div className="showcase-dock__controls">
                  <div className="showcase-dock__steppers">
                    <button
                      type="button"
                      className="icon-step-btn"
                      onClick={() => jumpToProjectIndex(activeProjectIndex - 1)}
                      aria-label="Công trình trước"
                    >
                      <ChevronLeft size={18} strokeWidth={2} />
                    </button>
                    <button
                      type="button"
                      className="icon-step-btn"
                      onClick={() => jumpToProjectIndex(activeProjectIndex + 1)}
                      aria-label="Công trình tiếp theo"
                    >
                      <ChevronRight size={18} strokeWidth={2} />
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setSelectedProject(currentProject)}
                  >
                    <Eye size={16} strokeWidth={1.9} aria-hidden="true" />
                    <span>Chi tiết bảng hiệu</span>
                  </button>
                </div>
              </div>

              <PartnerMarquee onSelectBrand={handleSelectPartnerBrand} />
            </div>
          </div>
        </div>
      </section>

      {/* PHẦN LỚN 1: 6 hạng mục công trình minh họa */}
      <section
        ref={sixSectionRef}
        id="showcase-six-section"
        className="page-section page-section--six"
      >
        <div className="page-container">
          <div className="section-head">
            <div>
              <h2 className="section-title">{SITE_CONFIG.sixSection.headline}</h2>
              <p className="section-desc">{SITE_CONFIG.sixSection.description}</p>
            </div>
            <button
              type="button"
              id="primary-quote-cta"
              className="btn-primary"
              onClick={() => openQuoteModal(null)}
            >
              <span>{SITE_CONFIG.sixSection.ctaLabel}</span>
              <ArrowUpRight size={17} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>

          <div className="six-grid" aria-label="6 phần ảnh công trình minh họa">
            {SHOWCASE_SIX_SLOTS.map((slot) => (
              <button
                key={slot.id}
                type="button"
                className="six-grid__item"
                onClick={() => handleSelectSlot(slot)}
              >
                <div className="six-grid__media">
                  <img
                    src={slot.image}
                    alt={slot.title}
                    className="six-grid__img"
                    loading="lazy"
                  />
                  {slot.isIllustrative && (
                    <span className="six-grid__badge">Minh họa {slot.slotNumber}/6</span>
                  )}
                </div>
                <div className="six-grid__meta">
                  <span className="six-grid__cat">{slot.category}</span>
                  <strong className="six-grid__title">{slot.title}</strong>
                  <span className="six-grid__note">{slot.note}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PHẦN LỚN 2: 1 hàng ngang ảnh bảng hiệu chạy từng tấm từng tấm */}
      <section
        ref={stripSectionRef}
        id="board-strip-section"
        className="page-section page-section--strip"
      >
        <div className="page-container">
          <div className="section-head">
            <div>
              <h2 className="section-title">{SITE_CONFIG.stripSection.headline}</h2>
              <p className="section-desc">{SITE_CONFIG.stripSection.description}</p>
            </div>
          </div>

          <SignboardStripCarousel onSelectProject={handleSelectProject} />
        </div>
      </section>

      <SiteFooter
        onOpenQuote={() => openQuoteModal(null)}
        onSelectStage={handleSelectStage}
      />

      <ScrollProgressNav
        ref={scrollNavRef}
        activeStage={activeStage}
        onSelectStage={handleSelectStage}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestConsult={(project) => openQuoteModal(project)}
      />

      <QuoteModal
        isOpen={quoteModalOpen}
        initialProject={quoteProjectRef}
        onClose={() => setQuoteModalOpen(false)}
      />
    </div>
  );
}

export default App;
