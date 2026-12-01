import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SITE_CONFIG } from '../data/siteConfig';

interface PreloaderSplashProps {
  onComplete: () => void;
}

/**
 * 4 hình khối vector SVG dựng lại chính xác tỷ lệ logo DK từ assets/logocty.jpg (viewBox 1147x958).
 */
// Path 1: Khung tam giác hở màu xanh dương (#0088E8)
const TRIANGLE_SILHOUETTE =
  'M 718 354 Q 738 358 750 338 L 574 68 L 62 906 L 1076 906 L 976 766 L 916 766 L 966 840 L 166 840 L 574 178 L 686 352 Q 700 356 718 354 Z';
const TRIANGLE_DRAW_PATH = 'M 718 348 L 574 122 L 114 874 L 1024 874 L 946 766';

// Path 2: Chữ D cách điệu màu đỏ (#D91414) kèm lỗ bên trong (evenodd)
const D_SILHOUETTE =
  'M 442 420 L 598 420 C 646 420 666 470 662 544 C 656 648 564 744 398 754 C 476 706 554 646 576 594 L 406 594 Z M 494 474 L 582 474 C 602 474 606 508 602 544 L 486 544 Z';
const D_DRAW_PATH =
  'M 398 754 C 520 718 628 632 632 538 C 636 456 602 446 446 446 L 444 570 L 586 570';

// Path 3: Thân đứng & chân cong chữ K màu đỏ (#D91414)
const K_SILHOUETTE =
  'M 683 420 L 751 420 L 751 584 C 818 594 878 686 948 754 C 874 756 814 676 751 626 L 751 754 L 683 754 Z';
const K_LEG_TO_STEM_UP = 'M 948 754 C 878 686 810 618 717 602 L 717 420';
const K_STEM_DOWN = 'M 717 602 L 717 754';

// Path 4: Chiếc lá xanh lá (#18A84B) phía trên bên phải chữ K
const LEAF_SILHOUETTE =
  'M 762 586 C 774 498 844 432 940 394 C 928 486 858 558 762 586 Z';

/**
 * Màn hình Preloader / Splash Screen (~3.3s) dựng logo DK vector nhiều lớp + GSAP Timeline:
 * - 0.0s–1.0s: Chạy nét viền rỗng ruột khung tam giác xanh dương
 * - 0.7s–1.4s: Chạy nét viền rỗng ruột chữ D đỏ từ mũi nhọn dưới lên
 * - 1.1s–1.7s: Chạy nét viền rỗng ruột chân & thân chữ K đỏ từ mũi nhọn chân phải lên
 * - 1.7s–2.1s: Bật "pop" đàn hồi chiếc lá xanh lá (back.out(1.7))
 * - 2.0s–2.7s: Tô đặc bên trong theo hiệu ứng gợn sóng lan tỏa từ tâm + bóng nổi 3D
 * - 2.8s–3.3s: Thu gọn mượt mà vào logo 3D trung tâm của website chính
 */
export function PreloaderSplash({ onComplete }: PreloaderSplashProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const triDrawRef = useRef<SVGPathElement>(null);
  const dDrawRef = useRef<SVGPathElement>(null);
  const kDrawUpRef = useRef<SVGPathElement>(null);
  const kDrawDownRef = useRef<SVGPathElement>(null);
  const leafGroupRef = useRef<SVGGElement>(null);
  const rippleClipCircleRef = useRef<SVGCircleElement>(null);
  const rippleWaveOuterRef = useRef<SVGCircleElement>(null);
  const rippleWaveInnerRef = useRef<SVGCircleElement>(null);
  const outlineLayerRef = useRef<SVGGElement>(null);
  const bevelHighlightRef = useRef<SVGGElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const finishedRef = useRef(false);

  const finishImmediately = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    timelineRef.current?.kill();

    const root = rootRef.current;
    if (!root) {
      onComplete();
      return;
    }

    root.style.pointerEvents = 'none';
    gsap.killTweensOf(root);

    let completed = false;
    const safeDone = () => {
      if (completed) return;
      completed = true;
      onComplete();
    };

    gsap.to(root, {
      opacity: 0,
      duration: 0.18,
      ease: 'power2.out',
      onComplete: safeDone,
    });
    window.setTimeout(safeDone, 220);
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const quick = window.setTimeout(() => finishImmediately(), 450);
      return () => window.clearTimeout(quick);
    }

    const prepStroke = (path: SVGPathElement | null) => {
      if (!path) return 0;
      const len = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: len,
        strokeDashoffset: len,
      });
      return len;
    };

    prepStroke(triDrawRef.current);
    prepStroke(dDrawRef.current);
    prepStroke(kDrawUpRef.current);
    prepStroke(kDrawDownRef.current);

    gsap.set(leafGroupRef.current, {
      scale: 0,
      opacity: 0,
      svgOrigin: '762 586',
    });
    gsap.set(rippleClipCircleRef.current, { attr: { r: 0 } });
    gsap.set(rippleWaveOuterRef.current, { attr: { r: 0 }, opacity: 0 });
    gsap.set(rippleWaveInnerRef.current, { attr: { r: 0 }, opacity: 0 });
    gsap.set(bevelHighlightRef.current, { opacity: 0 });
    gsap.set(captionRef.current, { opacity: 0, y: 10 });

    const tl = gsap.timeline({
      onComplete: () => {
        if (!finishedRef.current) {
          finishedRef.current = true;
          onComplete();
        }
      },
    });
    timelineRef.current = tl;

    // Giai đoạn A (0.0s - 1.0s): Khung tam giác xanh dương chạy nét viền rỗng ruột
    tl.to(
      triDrawRef.current,
      {
        strokeDashoffset: 0,
        duration: 1.0,
        ease: 'power1.inOut',
      },
      0.0,
    );

    // Giai đoạn B (0.7s - 1.4s): Chữ D đỏ chạy nét viền từ đầu nhọn phía dưới lên
    tl.to(
      dDrawRef.current,
      {
        strokeDashoffset: 0,
        duration: 0.7,
        ease: 'power2.out',
      },
      0.7,
    );

    // Giai đoạn C (1.1s - 1.7s): Chân & thân chữ K đỏ chạy nét viền từ mũi nhọn chân phải lên
    tl.to(
      kDrawUpRef.current,
      {
        strokeDashoffset: 0,
        duration: 0.6,
        ease: 'power2.out',
      },
      1.1,
    );
    tl.to(
      kDrawDownRef.current,
      {
        strokeDashoffset: 0,
        duration: 0.28,
        ease: 'power2.out',
      },
      1.42,
    );

    // Giai đoạn D (1.7s - 2.1s): Mảng lá xanh lá bật "pop" đàn hồi (0 -> 1.15 -> 1)
    tl.to(
      leafGroupRef.current,
      {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: 'back.out(1.7)',
      },
      1.7,
    );

    // Giai đoạn E (2.0s - 2.7s): Tô đặc đồng loạt kiểu gợn sóng lan tỏa từ tâm + bóng nổi 3D
    tl.to(
      rippleClipCircleRef.current,
      {
        attr: { r: 840 },
        duration: 0.7,
        ease: 'power2.inOut',
      },
      2.0,
    );
    tl.fromTo(
      rippleWaveOuterRef.current,
      { attr: { r: 10 }, opacity: 0.85 },
      {
        attr: { r: 840 },
        opacity: 0,
        duration: 0.72,
        ease: 'power2.out',
      },
      2.0,
    );
    tl.fromTo(
      rippleWaveInnerRef.current,
      { attr: { r: 0 }, opacity: 0.65 },
      {
        attr: { r: 720 },
        opacity: 0,
        duration: 0.68,
        ease: 'power2.out',
      },
      2.08,
    );
    tl.to(
      bevelHighlightRef.current,
      {
        opacity: 1,
        duration: 0.45,
        ease: 'power2.out',
      },
      2.22,
    );
    tl.to(
      outlineLayerRef.current,
      {
        opacity: 0.18,
        duration: 0.4,
        ease: 'power2.out',
      },
      2.3,
    );
    tl.to(
      captionRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.42,
        ease: 'power2.out',
      },
      2.05,
    );

    // Kết thúc (2.8s - 3.3s): Thu gọn mượt mà vào logo 3D trung tâm và mờ dần màn hình preloader
    tl.to(
      logoWrapRef.current,
      {
        scale: 0.78,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.inOut',
      },
      2.8,
    );
    tl.to(
      rootRef.current,
      {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.inOut',
      },
      2.8,
    );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="preloader-splash"
      role="dialog"
      aria-modal="true"
      aria-label="Đang khởi tạo không gian 3D Công ty TNHH Quảng Cáo Đăng Khoa"
    >
      <div className="preloader-splash__stage">
        <div ref={logoWrapRef} className="preloader-splash__logo-wrap">
          <svg
            viewBox="0 0 1147 958"
            className="preloader-splash__svg"
            aria-hidden="true"
          >
            <defs>
              {/* Mask hướng chạy nét cho từng đường Path 1, 2, 3 */}
              <mask id="mask-path1-tri" maskUnits="userSpaceOnUse">
                <path
                  ref={triDrawRef}
                  d={TRIANGLE_DRAW_PATH}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="150"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </mask>

              <mask id="mask-path2-d" maskUnits="userSpaceOnUse">
                <path
                  ref={dDrawRef}
                  d={D_DRAW_PATH}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="128"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </mask>

              <mask id="mask-path3-k" maskUnits="userSpaceOnUse">
                <g fill="none" stroke="#ffffff" strokeWidth="112" strokeLinecap="round" strokeLinejoin="round">
                  <path ref={kDrawUpRef} d={K_LEG_TO_STEM_UP} />
                  <path ref={kDrawDownRef} d={K_STEM_DOWN} />
                </g>
              </mask>

              {/* ClipPath lan tỏa từ tâm logo cho hiệu ứng tô đặc kiểu gợn sóng */}
              <clipPath id="ripple-fill-clip">
                <circle ref={rippleClipCircleRef} cx="574" cy="520" r="0" />
              </clipPath>

              {/* Gradient 3D Bevel khớp ảnh logocty.jpg */}
              <linearGradient id="dk-blue-3d" x1="15%" y1="10%" x2="85%" y2="92%">
                <stop offset="0%" stopColor="#42b7ff" />
                <stop offset="45%" stopColor="#0088E8" />
                <stop offset="100%" stopColor="#0057a3" />
              </linearGradient>

              <linearGradient id="dk-red-3d" x1="18%" y1="10%" x2="85%" y2="90%">
                <stop offset="0%" stopColor="#ff4646" />
                <stop offset="48%" stopColor="#D91414" />
                <stop offset="100%" stopColor="#940909" />
              </linearGradient>

              <linearGradient id="dk-green-3d" x1="15%" y1="15%" x2="88%" y2="85%">
                <stop offset="0%" stopColor="#35d96c" />
                <stop offset="50%" stopColor="#18A84B" />
                <stop offset="100%" stopColor="#0e6e30" />
              </linearGradient>

              {/* Bóng đổ chiều sâu 3D mềm */}
              <filter id="dk-3d-shadow" x="-15%" y="-15%" width="130%" height="135%">
                <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#000000" floodOpacity="0.6" />
              </filter>
            </defs>

            {/* LỚP 1: NÉT VIỀN RỖNG RUỘT (Giai đoạn A, B, C) */}
            <g ref={outlineLayerRef}>
              {/* Path 1: Khung tam giác hở xanh dương #0088E8 */}
              <path
                d={TRIANGLE_SILHOUETTE}
                fill="none"
                stroke="#0088E8"
                strokeWidth="5"
                strokeLinejoin="round"
                mask="url(#mask-path1-tri)"
              />

              {/* Path 2: Chữ D cách điệu đỏ #D91414 */}
              <path
                d={D_SILHOUETTE}
                fill="none"
                fillRule="evenodd"
                stroke="#D91414"
                strokeWidth="5"
                strokeLinejoin="round"
                mask="url(#mask-path2-d)"
              />

              {/* Path 3: Thân & chân chữ K đỏ #D91414 */}
              <path
                d={K_SILHOUETTE}
                fill="none"
                stroke="#D91414"
                strokeWidth="5"
                strokeLinejoin="round"
                mask="url(#mask-path3-k)"
              />
            </g>

            {/* Giai đoạn D: Chiếc lá xanh lá #18A84B bật pop đàn hồi */}
            <g ref={leafGroupRef}>
              <path
                d={LEAF_SILHOUETTE}
                fill="none"
                stroke="#18A84B"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <g clipPath="url(#ripple-fill-clip)" filter="url(#dk-3d-shadow)">
                <path d={LEAF_SILHOUETTE} fill="url(#dk-green-3d)" />
                <path
                  d="M 782 562 C 804 494 862 442 924 410"
                  fill="none"
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </g>
            </g>

            {/* LỚP 2: TÔ ĐẶC BÊN TRONG THEO HIỆU ỨNG GỢN SÓNG TỪ TÂM (Giai đoạn E) */}
            <g clipPath="url(#ripple-fill-clip)" filter="url(#dk-3d-shadow)">
              <path d={TRIANGLE_SILHOUETTE} fill="url(#dk-blue-3d)" />
              <path d={D_SILHOUETTE} fill="url(#dk-red-3d)" fillRule="evenodd" />
              <path d={K_SILHOUETTE} fill="url(#dk-red-3d)" />

              {/* Lớp highlight bevel 3D sáng mép trên giống logo gốc */}
              <g ref={bevelHighlightRef} fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path
                  d="M 574 92 L 106 882 M 574 92 L 728 338"
                  stroke="rgba(186, 232, 255, 0.55)"
                  strokeWidth="7"
                />
                <path
                  d="M 118 886 L 1044 886"
                  stroke="rgba(186, 232, 255, 0.35)"
                  strokeWidth="6"
                />
                <path
                  d="M 454 434 L 594 434 C 632 434 646 476 642 536"
                  stroke="rgba(255, 198, 198, 0.52)"
                  strokeWidth="6"
                />
                <path
                  d="M 697 434 L 697 738"
                  stroke="rgba(255, 198, 198, 0.45)"
                  strokeWidth="6"
                />
              </g>
            </g>

            {/* Viền gợn sóng ánh sáng lan tỏa từ tâm trong Giai đoạn E */}
            <circle
              ref={rippleWaveOuterRef}
              cx="574"
              cy="520"
              r="0"
              fill="none"
              stroke="rgba(128, 208, 255, 0.72)"
              strokeWidth="12"
            />
            <circle
              ref={rippleWaveInnerRef}
              cx="574"
              cy="520"
              r="0"
              fill="none"
              stroke="rgba(255, 255, 255, 0.55)"
              strokeWidth="5"
            />
          </svg>

          <p ref={captionRef} className="preloader-splash__caption">
            {SITE_CONFIG.companyName}
          </p>
        </div>
      </div>

      <button
        type="button"
        className="preloader-splash__skip"
        onClick={finishImmediately}
      >
        Bỏ qua
      </button>
    </div>
  );
}
