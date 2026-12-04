import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

const TIMELINE = [0, 0.15, 0.35, 0.55, 0.75, 0.9, 1.0];

const STARS = [
  { x: 10, y: 8, r: 1.2, delay: '0s' },
  { x: 18, y: 16, r: 0.9, delay: '1.2s' },
  { x: 25, y: 6, r: 1.4, delay: '2.4s' },
  { x: 33, y: 22, r: 0.8, delay: '0.6s' },
  { x: 41, y: 11, r: 1.1, delay: '1.8s' },
  { x: 49, y: 5, r: 1.5, delay: '0.3s' },
  { x: 56, y: 19, r: 0.9, delay: '2.1s' },
  { x: 64, y: 9, r: 1.3, delay: '1.1s' },
  { x: 72, y: 15, r: 1.0, delay: '2.8s' },
  { x: 79, y: 7, r: 1.2, delay: '0.8s' },
  { x: 88, y: 18, r: 1.4, delay: '1.6s' },
  { x: 93, y: 10, r: 0.9, delay: '2.2s' },
  { x: 14, y: 28, r: 1.0, delay: '1.5s' },
  { x: 29, y: 31, r: 0.8, delay: '0.4s' },
  { x: 61, y: 27, r: 1.1, delay: '2.6s' },
  { x: 84, y: 29, r: 0.9, delay: '1.9s' },
  { x: 46, y: 24, r: 0.85, delay: '3.1s' },
  { x: 74, y: 33, r: 1.0, delay: '0.9s' },
];

const FIREFLIES = [
  { left: '8%', bottom: '18%', delay: '0s', dur: '6.2s' },
  { left: '16%', bottom: '11%', delay: '1.4s', dur: '7.1s' },
  { left: '24%', bottom: '22%', delay: '2.3s', dur: '5.8s' },
  { left: '76%', bottom: '15%', delay: '0.8s', dur: '6.8s' },
  { left: '84%', bottom: '24%', delay: '1.9s', dur: '7.4s' },
  { left: '91%', bottom: '12%', delay: '3.0s', dur: '6.0s' },
];

const SUN_MOTES = [
  { left: '22%', top: '26%', delay: '0s', dur: '8.5s' },
  { left: '38%', top: '18%', delay: '1.7s', dur: '10.2s' },
  { left: '54%', top: '34%', delay: '2.9s', dur: '9.4s' },
  { left: '68%', top: '22%', delay: '0.9s', dur: '11.0s' },
  { left: '81%', top: '38%', delay: '2.1s', dur: '9.8s' },
];

/**
 * Full-viewport composited Living Landscape with continuous, reversible
 * scroll-controlled Day-to-Night transition + independent organic wind animations.
 */
export function LivingLandscape() {
  const prefersReducedMotion = useReducedMotion();
  const [pageHidden, setPageHidden] = useState(false);
  const [isLowPowerMobile, setIsLowPowerMobile] = useState(false);

  useEffect(() => {
    const onVisibility = () => setPageHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const check = () => {
      const narrow = window.innerWidth < 768;
      const lowCores =
        typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;
      setIsLowPowerMobile(narrow || lowCores);
    };
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.0005,
  });

  const p = prefersReducedMotion ? scrollYProgress : smoothProgress;

  // 1. Sky cross-fade layers: Day -> Afternoon -> Golden Hour -> Sunset -> Blue Twilight
  const afternoonSkyOpacity = useTransform(p, [0, 0.2, 0.35, 0.55], [0, 0.35, 1, 0.25]);
  const goldenSkyOpacity = useTransform(p, [0.3, 0.55, 0.72], [0, 1, 0.35]);
  const sunsetSkyOpacity = useTransform(p, [0.55, 0.75, 0.92], [0, 1, 0.25]);
  const twilightSkyOpacity = useTransform(p, [0.76, 0.9, 1.0], [0, 0.68, 1]);

  // 2. Sun arc position & warm-to-orange transformation
  const sunX = useTransform(p, TIMELINE, ['76vw', '73vw', '67vw', '61vw', '55vw', '51vw', '48vw']);
  const sunY = useTransform(p, TIMELINE, ['10vh', '17vh', '29vh', '47vh', '68vh', '87vh', '108vh']);
  const sunScale = useTransform(p, TIMELINE, [1, 1.02, 1.08, 1.18, 1.32, 1.24, 0.95]);
  const sunCoreOpacity = useTransform(p, [0, 0.75, 0.9, 0.97], [1, 0.95, 0.55, 0]);
  const sunOrangeHaloOpacity = useTransform(p, [0, 0.35, 0.55, 0.75, 0.93], [0, 0.3, 0.75, 1, 0]);

  // 3. Volumetric daytime sun rays & golden haze
  const sunRaysOpacity = useTransform(p, [0, 0.15, 0.35, 0.55, 0.75, 0.88], [0.58, 0.52, 0.44, 0.32, 0.12, 0]);
  const warmHazeOpacity = useTransform(p, [0, 0.35, 0.55, 0.75, 0.92, 1.0], [0.22, 0.38, 0.72, 0.85, 0.35, 0.12]);

  // 4. Layered environmental illumination across mountain & forest tiers
  const goldenForestTint = useTransform(p, [0.28, 0.55, 0.76, 0.92], [0, 0.42, 0.52, 0]);
  const twilightForestOverlay = useTransform(p, [0.55, 0.75, 0.9, 1.0], [0, 0.3, 0.65, 0.86]);
  const shadowLengthenOpacity = useTransform(p, [0.1, 0.35, 0.55, 0.75, 0.9], [0.06, 0.18, 0.28, 0.34, 0.15]);

  // 5. Stars & fireflies (only emerge near 90%–100% twilight)
  const starsOpacity = useTransform(p, [0.74, 0.88, 1.0], [0, 0.42, 0.92]);
  const firefliesOpacity = useTransform(p, [0.78, 0.9, 1.0], [0, 0.5, 0.88]);
  const daytimeMotesOpacity = useTransform(p, [0, 0.55, 0.78], [0.75, 0.55, 0]);

  // 6. Subtle multi-depth parallax (disabled on low-power mobile / reduced motion)
  const disableParallax = Boolean(prefersReducedMotion) || isLowPowerMobile;
  const mountainY = useTransform(p, [0, 1], disableParallax ? [0, 0] : [0, -18]);
  const distantForestY = useTransform(p, [0, 1], disableParallax ? [0, 0] : [0, -34]);
  const middleForestY = useTransform(p, [0, 1], disableParallax ? [0, 0] : [0, -54]);
  const grassY = useTransform(p, [0, 1], disableParallax ? [0, 0] : [0, -14]);

  return (
    <div
      className="living-landscape-root pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      data-page-hidden={pageHidden ? 'true' : 'false'}
      aria-hidden="true"
    >
      {/* LAYER 1: Continuous Sky Gradient Cross-Fade */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #9ECAE0 0%, #CEE4EC 42%, #EEF3EC 76%, #F6F4EC 100%)',
        }}
      />
      <motion.div
        className="absolute inset-0"
        style={{
          opacity: afternoonSkyOpacity,
          background:
            'linear-gradient(180deg, #A3C7DC 0%, #D9E5DF 46%, #F2EBDA 78%, #F6EFE0 100%)',
        }}
      />
      <motion.div
        className="absolute inset-0"
        style={{
          opacity: goldenSkyOpacity,
          background:
            'linear-gradient(180deg, #6E92AC 0%, #C5AE9A 44%, #ECC196 76%, #F4D2A7 100%)',
        }}
      />
      <motion.div
        className="absolute inset-0"
        style={{
          opacity: sunsetSkyOpacity,
          background:
            'linear-gradient(180deg, #3C566E 0%, #8A6160 42%, #CE7B54 74%, #E89D6B 100%)',
        }}
      />
      <motion.div
        className="absolute inset-0"
        style={{
          opacity: twilightSkyOpacity,
          background:
            'linear-gradient(180deg, #132434 0%, #1E3647 45%, #2B4856 78%, #35555F 100%)',
        }}
      />

      {/* LAYER 2: Stars (Twilight 85%–100%) */}
      <motion.div className="absolute inset-0" style={{ opacity: starsOpacity }}>
        <svg viewBox="0 0 1000 500" preserveAspectRatio="none" className="h-[55vh] w-full">
          {STARS.map((s, idx) => (
            <circle
              key={idx}
              cx={s.x * 10}
              cy={s.y * 8}
              r={s.r}
              fill="#F6F4EC"
              className="ll-star"
              style={{ animationDelay: s.delay }}
            />
          ))}
        </svg>
      </motion.div>

      {/* LAYER 3: Sun Arc, Glow & Volumetric Sunlight Rays */}
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{
          left: sunX,
          top: sunY,
          scale: sunScale,
          opacity: sunCoreOpacity,
          willChange: 'transform, opacity',
        }}
      >
        {/* Broad atmospheric solar halo */}
        <div
          className="h-72 w-72 rounded-full sm:h-96 sm:w-96"
          style={{
            background:
              'radial-gradient(circle, rgba(255,252,235,0.85) 0%, rgba(255,238,186,0.42) 32%, rgba(255,220,150,0) 70%)',
          }}
        />
        {/* Golden-orange sunset halo overlay */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            opacity: sunOrangeHaloOpacity,
            background:
              'radial-gradient(circle, rgba(255,212,138,0.95) 0%, rgba(226,120,66,0.58) 38%, rgba(197,124,86,0) 72%)',
          }}
        />
        {/* Crisp Solar Disc */}
        <div
          className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-20 sm:w-20"
          style={{
            background: 'radial-gradient(circle, #FFFFFF 15%, #FFF6D6 65%, #FFD789 100%)',
            boxShadow: '0 0 42px 10px rgba(255, 232, 165, 0.55)',
          }}
        />
      </motion.div>

      {/* Diagonal volumetric sunbeams filtering through canopy */}
      <motion.div
        className="ll-sun-rays absolute inset-0"
        style={{ opacity: sunRaysOpacity }}
      >
        <div
          className="h-full w-full"
          style={{
            background:
              'conic-gradient(from 195deg at 76% 12%, transparent 0deg, rgba(255,250,224,0.22) 9deg, transparent 17deg, rgba(255,247,210,0.16) 27deg, transparent 36deg, rgba(255,246,205,0.2) 48deg, transparent 60deg)',
          }}
        />
      </motion.div>

      {/* LAYER 4: Distant Mountain Silhouettes */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[44vh] sm:h-[48vh]"
        style={{ y: mountainY, willChange: 'transform' }}
      >
        <svg viewBox="0 0 1440 420" preserveAspectRatio="none" className="h-full w-full">
          {/* Far mountain range */}
          <path
            d="M0,190 L130,130 L260,175 L410,95 L560,160 L730,85 L900,152 L1060,92 L1230,148 L1360,110 L1440,142 L1440,420 L0,420 Z"
            fill="#89A8A8"
            fillOpacity="0.65"
          />
          {/* Secondary sage ridge */}
          <path
            d="M0,240 L160,188 L320,225 L490,158 L670,218 L840,165 L1010,222 L1190,168 L1340,210 L1440,185 L1440,420 L0,420 Z"
            fill="#6E8E82"
            fillOpacity="0.78"
          />
        </svg>
        {/* Warm golden-hour ridge tint */}
        <motion.svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          style={{ opacity: goldenForestTint }}
        >
          <path
            d="M0,240 L160,188 L320,225 L490,158 L670,218 L840,165 L1010,222 L1190,168 L1340,210 L1440,185 L1440,420 L0,420 Z"
            fill="#A66D52"
            fillOpacity="0.45"
          />
        </motion.svg>
        {/* Twilight mountain darkening */}
        <motion.svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          style={{ opacity: twilightForestOverlay }}
        >
          <path
            d="M0,190 L130,130 L260,175 L410,95 L560,160 L730,85 L900,152 L1060,92 L1230,148 L1360,110 L1440,142 L1440,420 L0,420 Z"
            fill="#233A48"
          />
          <path
            d="M0,240 L160,188 L320,225 L490,158 L670,218 L840,165 L1010,222 L1190,168 L1340,210 L1440,185 L1440,420 L0,420 Z"
            fill="#1B2F3B"
          />
        </motion.svg>
      </motion.div>

      {/* Atmospheric Valley Mist & Horizon Glow */}
      <motion.div
        className="absolute inset-x-0 bottom-[16vh] h-48"
        style={{
          opacity: warmHazeOpacity,
          background:
            'linear-gradient(180deg, transparent 0%, rgba(246, 232, 206, 0.45) 55%, rgba(221, 232, 217, 0.35) 100%)',
        }}
      />

      {/* LAYER 5: Distant Forest Tree Line */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[34vh] sm:h-[38vh]"
        style={{ y: distantForestY, willChange: 'transform' }}
      >
        <svg viewBox="0 0 1440 340" preserveAspectRatio="none" className="h-full w-full">
          <g className="ll-tree-b">
            <path
              d="M0,340 L0,190 L30,135 L58,185 L84,122 L112,182 L142,112 L175,175 L205,130 L236,184 L268,105 L302,174 L334,128 L368,185 L402,116 L435,178 L468,136 L502,188 L536,118 L572,182 L608,134 L642,190 L678,120 L712,182 L748,132 L784,186 L822,115 L858,180 L896,128 L932,185 L970,110 L1006,178 L1042,130 L1078,184 L1116,114 L1154,180 L1190,126 L1228,186 L1266,112 L1304,176 L1342,126 L1382,184 L1414,122 L1440,175 L1440,340 Z"
              fill="#466F5B"
            />
          </g>
        </svg>
        <motion.div
          className="absolute inset-0 bg-[#172C2B]"
          style={{
            opacity: twilightForestOverlay,
            mixBlendMode: 'multiply',
          }}
        />
      </motion.div>

      {/* LAYER 6: Middle Forest (Distinct Swaying Conifers & Deciduous Trees + Lengthening Shadows) */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[38vh] sm:h-[44vh]"
        style={{ y: middleForestY, willChange: 'transform' }}
      >
        <svg viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" className="h-full w-full">
          {/* Left grove */}
          <g className="ll-tree-a">
            <rect x="64" y="210" width="12" height="190" fill="#2A4438" />
            <polygon points="70,65 18,195 122,195" fill="#2F5D49" />
            <polygon points="70,115 10,245 130,245" fill="#264E3D" />
            <polygon points="70,170 4,295 136,295" fill="#204435" />
          </g>

          <g className="ll-tree-gust" style={{ animationDelay: '-3s' }}>
            <rect x="168" y="240" width="10" height="160" fill="#2C473A" />
            <circle cx="173" cy="185" r="54" fill="#3D7057" />
            <circle cx="144" cy="212" r="40" fill="#325F49" />
            <circle cx="204" cy="210" r="38" fill="#467C61" />
          </g>

          <g className="ll-tree-b" style={{ animationDelay: '-1.5s' }}>
            <polygon points="274,118 232,250 316,250" fill="#34644E" />
            <polygon points="274,170 222,305 326,305" fill="#285240" />
          </g>

          {/* Right grove */}
          <g className="ll-tree-b" style={{ animationDelay: '-2.2s' }}>
            <rect x="1165" y="235" width="10" height="165" fill="#2C473A" />
            <polygon points="1170,105 1126,238 1214,238" fill="#356650" />
            <polygon points="1170,160 1118,295 1222,295" fill="#285341" />
          </g>

          <g className="ll-tree-gust" style={{ animationDelay: '-5.4s' }}>
            <rect x="1272" y="218" width="14" height="182" fill="#2A4438" />
            <circle cx="1279" cy="162" r="58" fill="#3C6F56" />
            <circle cx="1244" cy="194" r="44" fill="#2F5E48" />
            <circle cx="1312" cy="192" r="42" fill="#4A8064" />
          </g>

          <g className="ll-tree-a" style={{ animationDelay: '-4.1s' }}>
            <polygon points="1376,72 1324,205 1428,205" fill="#2B5946" />
            <polygon points="1376,125 1316,258 1436,258" fill="#224939" />
            <polygon points="1376,185 1308,320 1444,320" fill="#1B3C2F" />
          </g>
        </svg>

        {/* Directional afternoon/sunset lengthening shadow & twilight darkening */}
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: shadowLengthenOpacity,
            background:
              'linear-gradient(245deg, transparent 35%, rgba(27, 46, 38, 0.55) 100%)',
          }}
        />
        <motion.div
          className="absolute inset-0 bg-[#0F2122]"
          style={{ opacity: twilightForestOverlay }}
        />
      </motion.div>

      {/* LAYER 7A: Foreground Framing Canopy Branches (Desktop/Tablet Only so mobile stays crisp) */}
      {!isLowPowerMobile && (
        <div className="absolute inset-x-0 top-12 hidden h-64 overflow-hidden md:block">
          <svg
            viewBox="0 0 1440 260"
            preserveAspectRatio="none"
            className="h-full w-full opacity-80"
          >
            {/* Top-left overhanging branch + nested leaf clusters */}
            <g className="ll-branch-left">
              <path
                d="M-10,18 Q95,46 215,34 Q145,58 75,64 Z"
                fill="#264738"
              />
              <g className="ll-leaf-cluster" style={{ animationDelay: '-0.8s' }}>
                <ellipse cx="78" cy="36" rx="34" ry="18" fill="#315D49" />
                <ellipse cx="136" cy="44" rx="28" ry="15" fill="#3F7259" />
                <ellipse cx="192" cy="35" rx="22" ry="12" fill="#528669" />
              </g>
            </g>

            {/* Top-right overhanging branch + nested leaf clusters */}
            <g className="ll-branch-right" style={{ animationDelay: '-2.6s' }}>
              <path
                d="M1450,24 Q1335,54 1218,40 Q1290,66 1368,72 Z"
                fill="#264738"
              />
              <g className="ll-leaf-cluster" style={{ animationDelay: '-1.9s' }}>
                <ellipse cx="1365" cy="40" rx="36" ry="18" fill="#2E5946" />
                <ellipse cx="1302" cy="48" rx="28" ry="15" fill="#3D7057" />
                <ellipse cx="1244" cy="40" rx="20" ry="12" fill="#4E8366" />
              </g>
            </g>
          </svg>
        </div>
      )}

      {/* LAYER 7B: Foreground Meadow Grass & Wild Reeds Moving Continuously in Wind */}
      <motion.div
        className="absolute inset-x-0 -bottom-2 h-24 sm:h-32"
        style={{ y: grassY, willChange: 'transform' }}
      >
        <svg viewBox="0 0 1440 130" preserveAspectRatio="none" className="h-full w-full">
          {/* Base meadow bank */}
          <path d="M0,108 Q360,88 720,104 T1440,96 L1440,130 L0,130 Z" fill="#244B3C" />

          {/* Staggered swaying grass tufts across horizon */}
          <g className="ll-grass-a" fill="#2D5A47">
            {[40, 120, 210, 310, 420, 540, 660, 790, 910, 1030, 1150, 1270, 1380].map((x) => (
              <path
                key={x}
                d={`M${x},125 Q${x - 8},76 ${x - 16},44 Q${x - 2},78 ${x + 6},125 M${x + 12},125 Q${x + 20},70 ${x + 30},38 Q${x + 24},78 ${x + 18},125`}
              />
            ))}
          </g>

          <g className="ll-grass-b" fill="#3D7057" style={{ animationDelay: '-2.1s' }}>
            {[75, 165, 260, 365, 480, 600, 725, 850, 970, 1090, 1210, 1325, 1415].map((x) => (
              <path
                key={x}
                d={`M${x},126 Q${x + 6},82 ${x + 14},52 Q${x + 12},86 ${x + 7},126 M${x - 10},126 Q${x - 18},88 ${x - 24},62 Q${x - 12},92 ${x - 4},126`}
              />
            ))}
          </g>
        </svg>
        <motion.div
          className="absolute inset-0 bg-[#122426]"
          style={{ opacity: twilightForestOverlay }}
        />
      </motion.div>

      {/* LAYER 8 & 9: Drifting Leaves, Sunlit Motes & Twilight Fireflies */}
      {!prefersReducedMotion && (
        <>
          {/* Occasional drifting leaves */}
          <svg
            viewBox="0 0 24 24"
            className="ll-drifting-leaf-a absolute left-0 top-[14%] h-4 w-4 text-[#558268]"
          >
            <path d="M4,20 C4,10 11,4 20,4 C20,13 14,20 4,20 Z" fill="currentColor" />
          </svg>
          {!isLowPowerMobile && (
            <svg
              viewBox="0 0 24 24"
              className="ll-drifting-leaf-b absolute left-0 top-[26%] h-3.5 w-3.5 text-[#879F83]"
              style={{ animationDelay: '-11s' }}
            >
              <path d="M4,20 C4,10 11,4 20,4 C20,13 14,20 4,20 Z" fill="currentColor" />
            </svg>
          )}

          {/* Subtle daytime sunlit motes */}
          {!isLowPowerMobile && (
            <motion.div className="absolute inset-0" style={{ opacity: daytimeMotesOpacity }}>
              {SUN_MOTES.map((m, idx) => (
                <span
                  key={idx}
                  className="ll-mote absolute h-1.5 w-1.5 rounded-full bg-[#FFFDF0]"
                  style={{
                    left: m.left,
                    top: m.top,
                    animationDelay: m.delay,
                    animationDuration: m.dur,
                  }}
                />
              ))}
            </motion.div>
          )}

          {/* Minimal twilight fireflies near lower trees */}
          <motion.div className="absolute inset-0" style={{ opacity: firefliesOpacity }}>
            {FIREFLIES.map((f, idx) => (
              <span
                key={idx}
                className="ll-firefly absolute h-2 w-2 rounded-full bg-[#F6D38A]"
                style={{
                  left: f.left,
                  bottom: f.bottom,
                  animationDelay: f.delay,
                  animationDuration: f.dur,
                  boxShadow: '0 0 10px 2px rgba(246, 211, 138, 0.75)',
                }}
              />
            ))}
          </motion.div>
        </>
      )}
    </div>
  );
}
