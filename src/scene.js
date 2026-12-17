import { getEndProgress, getNightProgress } from './portfolioLogic.js';

/**
 * Background scene: scrolling sets the sun (CSS reads --night), and a canvas
 * draws the reflection of the sun (and, at the end of the page, the moon).
 */
export function initScene() {
  const root = document.documentElement;
  const canvas = document.getElementById('water');
  const ctx = canvas?.getContext('2d');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let night = 0;
  let end = 0;
  let width = 0;
  let height = 0;
  let sunX = 0;
  let frameId = 0;
  let lastFrame = 0;

  function drawWater(time) {
    if (!ctx || !width) return;
    ctx.clearRect(0, 0, width, height);

    // Thin glints: tight under the sun, wider and sparser toward the viewer.
    const rows = Math.round(height / 7);
    for (let i = 0; i < rows; i++) {
      const depth = i / rows;
      const y = 3 + depth * height;
      const spread = 46 + depth * Math.min(width * 0.2, 240);
      const wobble = Math.sin(time * 0.0009 + i * 1.7) * (4 + depth * 22);
      const pulse = 0.6 + 0.4 * Math.sin(time * 0.0013 + i * 2.3);
      const half = spread * (0.45 + 0.55 * pulse);
      const alpha = (0.7 - depth * 0.5) * pulse * (1 - night + end * 0.6);

      const glint = ctx.createLinearGradient(sunX + wobble - half, 0, sunX + wobble + half, 0);
      glint.addColorStop(0, 'rgba(255, 196, 150, 0)');
      glint.addColorStop(0.5, `rgba(255, 214, 170, ${alpha})`);
      glint.addColorStop(1, 'rgba(255, 196, 150, 0)');
      ctx.fillStyle = glint;
      ctx.fillRect(sunX + wobble - half, y, half * 2, 1.5 + depth * 2);
    }
  }

  function tick(time) {
    // 30fps is plenty for slow water.
    if (time - lastFrame > 32) {
      lastFrame = time;
      drawWater(time);
    }
    frameId = window.requestAnimationFrame(tick);
  }

  /** Animate only while the water is visible and motion is welcome. */
  function updateLoop() {
    const shouldRun = !reducedMotion.matches && !document.hidden && (night < 1 || end > 0);
    if (shouldRun && !frameId) {
      frameId = window.requestAnimationFrame(tick);
    } else if (!shouldRun) {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
      drawWater(lastFrame);
    }
  }

  function resize() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sunX = (parseFloat(getComputedStyle(root).getPropertyValue('--sun-x')) / 100) * width;
    drawWater(lastFrame);
  }

  let scrollPending = false;
  function applyScroll() {
    scrollPending = false;
    night = getNightProgress(window.scrollY, window.innerHeight);
    // --end never outruns --night, so very short pages stay at dusk.
    const remaining = root.scrollHeight - window.innerHeight - window.scrollY;
    end = night * getEndProgress(remaining, window.innerHeight);
    root.style.setProperty('--night', night.toFixed(3));
    root.style.setProperty('--end', end.toFixed(3));
    document.querySelector('.site-header')?.classList.toggle('is-scrolled', window.scrollY > 24);
    updateLoop();
  }

  window.addEventListener(
    'scroll',
    () => {
      if (scrollPending) return;
      scrollPending = true;
      window.requestAnimationFrame(applyScroll);
    },
    { passive: true },
  );
  window.addEventListener('resize', () => {
    resize();
    applyScroll();
  });
  document.addEventListener('visibilitychange', updateLoop);
  reducedMotion.addEventListener('change', updateLoop);

  resize();
  applyScroll();
}
