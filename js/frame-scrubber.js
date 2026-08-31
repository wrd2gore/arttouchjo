/**
 * ArtTouch Jordan — Hero Canvas Frame Scrubber Engine
 * Apple-style 240-frame hardware-accelerated scroll and touch sequence
 */
const CONFIG = {
    totalFrames: 240,
    framePathPrefix: 'assets/frames/frame_',
    frameExtension: '.jpg',
    lerpFactor: 0.18,
};
export class HeroFrameScrubber {
    constructor() {
        this.images = [];
        this.loadedCount = 0;
        this.isReady = false;
        this.targetFrame = 1;
        this.currentFrame = 1;
        this.lastRenderedFrame = -1;
        this.isReducedMotion = false;
        this.isTouchingHero = false;
        const canvasEl = document.getElementById('hero-canvas');
        if (!canvasEl) {
            throw new Error('Hero canvas element #hero-canvas not found in DOM.');
        }
        const context = canvasEl.getContext('2d', { alpha: false });
        if (!context) {
            throw new Error('Unable to acquire 2D rendering context for hero canvas.');
        }
        this.canvas = canvasEl;
        this.ctx = context;
        this.scrollTrack = document.querySelector('.hero-scroll-track');
        this.preloader = document.getElementById('hero-preloader');
        this.preloaderBar = document.getElementById('preloader-bar');
        this.preloaderText = document.getElementById('preloader-status-text');
        this.hudCurrentFrame = document.getElementById('hud-current-frame');
        this.hudProgressBar = document.getElementById('hud-progress-bar');
        this.btnFrameStart = document.getElementById('btn-frame-start');
        this.btnFrameEnd = document.getElementById('btn-frame-end');
        this.checkReducedMotion();
        this.bindEvents();
        this.resizeCanvas();
        this.preloadFrames();
        this.startAnimationLoop();
    }
    formatFrameIndex(index) {
        return String(index).padStart(3, '0');
    }
    checkReducedMotion() {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        this.isReducedMotion = mediaQuery.matches;
        mediaQuery.addEventListener('change', (e) => {
            this.isReducedMotion = e.matches;
            if (this.isReducedMotion) {
                this.renderFrame(CONFIG.totalFrames);
            }
        });
    }
    preloadFrames() {
        for (let i = 1; i <= CONFIG.totalFrames; i++) {
            const img = new Image();
            const frameIndexStr = this.formatFrameIndex(i);
            img.src = `${CONFIG.framePathPrefix}${frameIndexStr}${CONFIG.frameExtension}`;
            img.onload = () => {
                this.loadedCount++;
                this.updatePreloaderProgress();
                if (this.loadedCount === 1) {
                    this.renderFrame(1);
                }
                if (this.loadedCount >= CONFIG.totalFrames) {
                    this.onAllFramesLoaded();
                }
            };
            img.onerror = () => {
                this.loadedCount++;
                if (this.loadedCount >= CONFIG.totalFrames) {
                    this.onAllFramesLoaded();
                }
            };
            this.images[i] = img;
        }
    }
    updatePreloaderProgress() {
        const percent = Math.floor((this.loadedCount / CONFIG.totalFrames) * 100);
        if (this.preloaderBar) {
            this.preloaderBar.style.width = `${percent}%`;
        }
        if (this.preloaderText) {
            this.preloaderText.textContent = `CRAFTING SEQUENCE ${percent}% (${this.loadedCount}/${CONFIG.totalFrames})`;
        }
    }
    onAllFramesLoaded() {
        this.isReady = true;
        if (this.preloader) {
            this.preloader.classList.add('is-loaded');
            setTimeout(() => {
                if (this.preloader) {
                    this.preloader.style.display = 'none';
                }
            }, 700);
        }
        this.renderFrame(Math.round(this.currentFrame));
    }
    resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width * dpr;
        this.canvas.height = rect.height * dpr;
        this.lastRenderedFrame = -1;
        this.renderFrame(Math.round(this.currentFrame));
    }
    renderFrame(frameIndex) {
        const img = this.images[frameIndex];
        if (!img || !img.complete || img.naturalWidth === 0)
            return;
        if (frameIndex === this.lastRenderedFrame)
            return;
        this.lastRenderedFrame = frameIndex;
        const canvasWidth = this.canvas.width;
        const canvasHeight = this.canvas.height;
        const imgWidth = img.naturalWidth;
        const imgHeight = img.naturalHeight;
        // Cover Aspect Ratio
        const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
        const renderWidth = imgWidth * scale;
        const renderHeight = imgHeight * scale;
        const renderX = (canvasWidth - renderWidth) / 2;
        const renderY = (canvasHeight - renderHeight) / 2;
        this.ctx.drawImage(img, renderX, renderY, renderWidth, renderHeight);
        // Update HUD Elements
        if (this.hudCurrentFrame) {
            this.hudCurrentFrame.textContent = this.formatFrameIndex(frameIndex);
        }
        if (this.hudProgressBar) {
            const progressPct = ((frameIndex - 1) / (CONFIG.totalFrames - 1)) * 100;
            this.hudProgressBar.style.width = `${progressPct.toFixed(1)}%`;
        }
    }
    updateScrollProgress() {
        if (!this.scrollTrack || this.isReducedMotion)
            return;
        const trackRect = this.scrollTrack.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const scrollDistance = this.scrollTrack.offsetHeight - windowHeight;
        if (scrollDistance <= 0)
            return;
        const scrolled = -trackRect.top;
        const progress = Math.min(Math.max(scrolled / scrollDistance, 0), 1);
        this.targetFrame = Math.min(Math.max(Math.floor(progress * (CONFIG.totalFrames - 1)) + 1, 1), CONFIG.totalFrames);
    }
    startAnimationLoop() {
        const loop = () => {
            if (!this.isReducedMotion && this.isReady) {
                const delta = this.targetFrame - this.currentFrame;
                if (Math.abs(delta) > 0.01) {
                    this.currentFrame += delta * CONFIG.lerpFactor;
                }
                else {
                    this.currentFrame = this.targetFrame;
                }
                this.renderFrame(Math.round(this.currentFrame));
            }
            requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
    }
    bindEvents() {
        window.addEventListener('scroll', () => this.updateScrollProgress(), { passive: true });
        window.addEventListener('resize', () => {
            this.resizeCanvas();
            this.updateScrollProgress();
        });
        // Touch / Mobile Swiping
        window.addEventListener('touchstart', () => {
            if (!this.scrollTrack)
                return;
            const trackRect = this.scrollTrack.getBoundingClientRect();
            if (trackRect.top <= 0 && trackRect.bottom >= window.innerHeight) {
                this.isTouchingHero = true;
            }
        }, { passive: true });
        window.addEventListener('touchmove', () => {
            if (this.isTouchingHero) {
                this.updateScrollProgress();
            }
        }, { passive: true });
        window.addEventListener('touchend', () => {
            this.isTouchingHero = false;
        }, { passive: true });
        // Reduced Motion Fallback UI buttons
        if (this.btnFrameStart) {
            this.btnFrameStart.addEventListener('click', () => {
                this.targetFrame = 1;
                this.currentFrame = 1;
                this.renderFrame(1);
            });
        }
        if (this.btnFrameEnd) {
            this.btnFrameEnd.addEventListener('click', () => {
                this.targetFrame = CONFIG.totalFrames;
                this.currentFrame = CONFIG.totalFrames;
                this.renderFrame(CONFIG.totalFrames);
            });
        }
    }
}
// Auto-initialize when loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new HeroFrameScrubber());
}
else {
    new HeroFrameScrubber();
}
