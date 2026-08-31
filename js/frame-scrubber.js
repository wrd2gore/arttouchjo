/**
 * ArtTouch Jordan (arttouchjo) — Hero Canvas Scrubber Engine
 * Apple-style 240-frame hardware-accelerated scroll & touch sequence
 */

(function () {
  'use strict';

  const TOTAL_FRAMES = 240;
  const FRAME_PATH_PREFIX = 'assets/frames/frame_';
  const FRAME_EXTENSION = '.jpg';

  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: false });
  const scrollTrack = document.querySelector('.hero-scroll-track');
  const preloader = document.getElementById('hero-preloader');
  const preloaderBar = document.getElementById('preloader-bar');
  const preloaderText = document.getElementById('preloader-status-text');
  const hudCurrentFrame = document.getElementById('hud-current-frame');
  const hudProgressBar = document.getElementById('hud-progress-bar');
  const btnFrameStart = document.getElementById('btn-frame-start');
  const btnFrameEnd = document.getElementById('btn-frame-end');

  // Preloaded image cache
  const images = [];
  let loadedCount = 0;
  let isReady = false;

  // Frame Interpolation State
  let targetFrame = 1;
  let currentFrame = 1;
  let lastRenderedFrame = -1;
  let isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Format integer index to 3-digit string (e.g. 1 -> "001", 42 -> "042")
   */
  function formatFrameIndex(index) {
    return String(index).padStart(3, '0');
  }

  /**
   * Preload all 240 frames with progressive UI progress
   */
  function preloadFrames() {
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const frameIndexStr = formatFrameIndex(i);
      img.src = `${FRAME_PATH_PREFIX}${frameIndexStr}${FRAME_EXTENSION}`;

      img.onload = () => {
        loadedCount++;
        const percent = Math.floor((loadedCount / TOTAL_FRAMES) * 100);

        if (preloaderBar) preloaderBar.style.width = `${percent}%`;
        if (preloaderText) preloaderText.textContent = `CRAFTING SEQUENCE ${percent}% (${loadedCount}/${TOTAL_FRAMES})`;

        // When initial critical batch is loaded, start rendering frame 1
        if (loadedCount === 1) {
          renderFrame(1);
        }

        if (loadedCount >= TOTAL_FRAMES) {
          onAllFramesLoaded();
        }
      };

      img.onerror = () => {
        loadedCount++;
        if (loadedCount >= TOTAL_FRAMES) {
          onAllFramesLoaded();
        }
      };

      images[i] = img;
    }
  }

  function onAllFramesLoaded() {
    isReady = true;
    if (preloader) {
      preloader.classList.add('is-loaded');
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 700);
    }
    renderFrame(Math.round(currentFrame));
  }

  /**
   * Resize Canvas to match screen size with High DPI sharpness
   */
  function resizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    lastRenderedFrame = -1; // Force re-render
    renderFrame(Math.round(currentFrame));
  }

  /**
   * Render specific frame on Canvas with 'cover' aspect ratio containment
   */
  function renderFrame(frameIndex) {
    if (!ctx || !canvas) return;
    const img = images[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    if (frameIndex === lastRenderedFrame) return;
    lastRenderedFrame = frameIndex;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;

    // Calculate aspect ratio cover
    const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
    const renderWidth = imgWidth * scale;
    const renderHeight = imgHeight * scale;
    const renderX = (canvasWidth - renderWidth) / 2;
    const renderY = (canvasHeight - renderHeight) / 2;

    ctx.drawImage(img, renderX, renderY, renderWidth, renderHeight);

    // Update HUD
    if (hudCurrentFrame) {
      hudCurrentFrame.textContent = formatFrameIndex(frameIndex);
    }
    if (hudProgressBar) {
      const progressPct = ((frameIndex - 1) / (TOTAL_FRAMES - 1)) * 100;
      hudProgressBar.style.width = `${progressPct.toFixed(1)}%`;
    }
  }

  /**
   * Calculate target frame from scroll position within .hero-scroll-track
   */
  function updateScrollProgress() {
    if (!scrollTrack || isReducedMotion) return;

    const trackRect = scrollTrack.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const scrollDistance = scrollTrack.offsetHeight - windowHeight;

    if (scrollDistance <= 0) return;

    // How far we have scrolled into the track (0 when top is at top of viewport, 1 when bottom hits bottom)
    const scrolled = -trackRect.top;
    const progress = Math.min(Math.max(scrolled / scrollDistance, 0), 1);

    targetFrame = Math.min(Math.max(Math.floor(progress * (TOTAL_FRAMES - 1)) + 1, 1), TOTAL_FRAMES);
  }

  /**
   * 60fps / 120fps Animation Loop with Linear Interpolation (lerp)
   */
  function animationLoop() {
    if (!isReducedMotion) {
      // Smooth lerp toward targetFrame
      const delta = targetFrame - currentFrame;
      if (Math.abs(delta) > 0.01) {
        currentFrame += delta * 0.18;
      } else {
        currentFrame = targetFrame;
      }

      renderFrame(Math.round(currentFrame));
    }
    requestAnimationFrame(animationLoop);
  }

  // --- Reduced Motion Controls ---
  if (btnFrameStart) {
    btnFrameStart.addEventListener('click', () => {
      targetFrame = 1;
      currentFrame = 1;
      renderFrame(1);
    });
  }

  if (btnFrameEnd) {
    btnFrameEnd.addEventListener('click', () => {
      targetFrame = TOTAL_FRAMES;
      currentFrame = TOTAL_FRAMES;
      renderFrame(TOTAL_FRAMES);
    });
  }

  // Watch for reduced motion preference changes
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => {
    isReducedMotion = e.matches;
    if (isReducedMotion) {
      renderFrame(TOTAL_FRAMES);
    }
  });

  // --- Mobile Touch / Swipe Gesture Handler ---
  let touchStartY = 0;
  let isTouchingHero = false;

  window.addEventListener('touchstart', (e) => {
    if (!scrollTrack) return;
    const trackRect = scrollTrack.getBoundingClientRect();
    if (trackRect.top <= 0 && trackRect.bottom >= window.innerHeight) {
      touchStartY = e.touches[0].clientY;
      isTouchingHero = true;
    }
  }, { passive: true });

  window.addEventListener('touchmove', () => {
    if (isTouchingHero) {
      updateScrollProgress();
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isTouchingHero = false;
  }, { passive: true });

  // --- Event Listeners ---
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener('resize', () => {
    resizeCanvas();
    updateScrollProgress();
  });

  // Initialize
  resizeCanvas();
  preloadFrames();
  requestAnimationFrame(animationLoop);

})();
