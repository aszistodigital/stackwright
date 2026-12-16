import { Fragment, useState, useEffect, useRef } from 'react';
import { ArrowRight } from './Icons';
import { CTAButton } from './Primitives';

// A bottle lying on its side tells the headline's story. Work moves freely in the
// body, slows to a crawl and turns red where the neck squeezes it ("I'm the
// bottleneck"), then leaves the mouth in quick, orderly lines ("And I fix that").
// The neck stays red the whole time. The bottle itself never changes.
const SHOULDER = 0.46;  // where the body starts to narrow (fraction of bottle length)
const NECK     = 0.69;  // where the neck begins
const LIP      = [0.935, 0.98];
const LANES    = 3;
const OPEN_AT  = 2000;  // ms after load, just as "And I fix that." lands
const OPEN_FOR = 1500;

const ease  = (t) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function useBottle(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, raf = null, onScreen = true, open = still ? 1 : 0;
    let x0, L, R, N, neckX, mouthX, pace, dot;
    let particles = [];
    const started = performance.now();

    const measure = () => {
      const dpr = window.devicePixelRatio || 1;
      W = canvas.offsetWidth; H = canvas.offsetHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.min(H * 0.42, W * 0.145);            // half the body's height
      L = Math.min(W * 0.8, R * 7.6);               // base to mouth
      N = Math.max(R * 0.2, 9);                     // half the neck's height
      x0 = (W - L) * 0.4;
      neckX = x0 + L * NECK; mouthX = x0 + L;
      pace = clamp(L / 800, 0.5, 1.1);
      dot = clamp(R / 100, 0.68, 1.05);
    };

    // Half the bottle's height at any point along it.
    const halfAt = (x) => {
      const t = clamp((x - x0) / L, 0, 1);
      if (t < 0.035) return R * (0.8 + 0.2 * Math.sqrt(1 - (1 - t / 0.035) ** 2));
      if (t < SHOULDER) return R;
      if (t < NECK) return N + (R - N) * (0.5 + 0.5 * Math.cos(Math.PI * ((t - SHOULDER) / (NECK - SHOULDER)) ** 1.12));
      return N;
    };

    const spawn = (x) => {
      const speed = (Math.random() * 1.1 + 1.2) * pace;
      const r = (Math.random() * 2.2 + 2) * dot;
      return {
        x, r, speed, vx: speed, age: 0,
        y: H / 2 + (Math.random() * 2 - 1) * (halfAt(x) - r - 3),
        vy: (Math.random() - 0.5) * 3,
        lane: ((Math.floor(Math.random() * LANES) + 0.5) / LANES) * 2 - 1,
      };
    };

    const step = () => {
      const cy = H / 2, body = L * NECK;
      const inside = particles.filter((p) => p.x < neckX).length;
      const room = body * R * 2 / (still ? 900 : 780) / (dot * dot);
      if (inside < room && Math.random() < 0.42) particles.push(spawn(x0 + 10 + Math.random() * L * 0.12));
      particles = particles.filter((p) => p.x < W + 20);

      for (const p of particles) {
        p.age++;
        const half = halfAt(p.x);
        const steady = pace * 2.5;
        const crawl = pace * (0.1 + 0.42 * open);      // nearly stuck at first, then a slow squeeze
        if (p.x < neckX) {
          // They feel the neck coming, so they brake before the walls close in.
          const ahead = clamp((halfAt(p.x + L * 0.07) - N) / (R - N), 0, 1);
          p.vx += (crawl + (p.speed - crawl) * ahead ** 1.3 - p.vx) * 0.07;
          p.vy = clamp(p.vy + (Math.random() - 0.5) * 0.45 * (0.25 + 0.75 * ahead), -3, 3);
          p.vy += (cy + p.lane * half * 0.6 - p.y) * 0.03 * (1 - ahead);
          p.vy *= 1 - 0.2 * (1 - ahead);
        } else {
          const free = p.x > mouthX;
          p.vx += ((free ? steady : crawl) - p.vx) * (free ? 0.05 : 0.12);
          const out = ease(clamp((p.x - mouthX) / (R * 2.6), 0, 1));
          const spread = N * 0.62 + (R * 0.52 - N * 0.62) * out;
          p.vy += (cy + p.lane * spread - p.y) * 0.07;
          p.vy *= 0.7;
        }
        p.x += p.vx; p.y += p.vy;
      }

      // Dots take up space, so they really do pile up at the shoulders.
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        if (a.x > mouthX) continue;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j], dx = b.x - a.x, dy = b.y - a.y, gap = a.r + b.r + 1.5;
          if (Math.abs(dx) > gap || Math.abs(dy) > gap) continue;
          const d = Math.hypot(dx, dy) || 0.01;
          if (d >= gap) continue;
          const push = (gap - d) * 0.25;
          a.x -= dx / d * push; a.y -= dy / d * push;
          b.x += dx / d * push; b.y += dy / d * push;
        }
      }

      for (const p of particles) {
        if (p.x > mouthX) continue;
        p.x = Math.max(p.x, x0 + p.r + 4);
        const limit = Math.max(halfAt(p.x) - p.r - 2, 0);
        if (p.y < cy - limit) { p.y = cy - limit; p.vy =  Math.abs(p.vy) * 0.6; }
        if (p.y > cy + limit) { p.y = cy + limit; p.vy = -Math.abs(p.vy) * 0.6; }
      }
    };

    const outline = () => {
      const cy = H / 2;
      ctx.beginPath();
      ctx.moveTo(mouthX, cy - N);
      for (let x = mouthX; x > x0; x -= 2) ctx.lineTo(x, cy - halfAt(x));
      ctx.lineTo(x0, cy - halfAt(x0));
      ctx.quadraticCurveTo(x0 + R * 0.14, cy, x0, cy + halfAt(x0));   // the dent in the base
      for (let x = x0; x < mouthX; x += 2) ctx.lineTo(x, cy + halfAt(x));
      ctx.lineTo(mouthX, cy + N);
    };

    const paint = () => {
      const cy = H / 2;
      ctx.clearRect(0, 0, W, H);

      // Glass
      const glass = ctx.createLinearGradient(0, cy - R, 0, cy + R);
      glass.addColorStop(0, 'rgba(222,161,147,0.15)');
      glass.addColorStop(0.35, 'rgba(195,118,96,0.06)');
      glass.addColorStop(1, 'rgba(195,118,96,0.12)');
      outline(); ctx.fillStyle = glass; ctx.fill();

      // Pain where the work is stuck: it fills the neck and throbs like a sore spot.
      const throb = still ? 0.8 : 0.72 + 0.28 * Math.sin(performance.now() / 520);
      ctx.save();
      outline(); ctx.clip();
      const pain = ctx.createLinearGradient(x0 + L * 0.48, 0, mouthX, 0);
      pain.addColorStop(0,    'rgba(224,36,36,0)');
      pain.addColorStop(0.36, `rgba(224,36,36,${0.5 * throb})`);
      pain.addColorStop(0.62, `rgba(224,36,36,${0.46 * throb})`);
      pain.addColorStop(1,    'rgba(224,36,36,0.06)');
      ctx.fillStyle = pain; ctx.fillRect(x0 + L * 0.48, cy - R, L * 0.52, R * 2);
      ctx.restore();

      const hx = x0 + L * 0.71, hr = R * 1.25;
      const halo = ctx.createRadialGradient(hx, cy, 0, hx, cy, hr);
      halo.addColorStop(0,    `rgba(232,40,40,${0.5 * throb})`);
      halo.addColorStop(0.4,  `rgba(214,40,40,${0.2 * throb})`);
      halo.addColorStop(1,    'rgba(214,40,40,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(hx - hr, cy - hr, hr * 2, hr * 2);

      const CREAM = [243, 230, 218], RED = [255, 74, 66], ROSE = [226, 164, 150];
      for (const p of particles) {
        // cream in the body, red in the neck, rose gold once it is out
        const hurt = clamp((p.x - (x0 + L * 0.5)) / (L * 0.17), 0, 1);
        const free = clamp((p.x - x0 - L * 0.93) / (L * 0.12), 0, 1);
        const c = CREAM.map((v, i) => { const h = v + (RED[i] - v) * hurt; return Math.round(h + (ROSE[i] - h) * free); });
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c},${(0.5 + 0.45 * hurt) * Math.min(p.age / 30, 1)})`;
        ctx.fill();
      }

      // Walls, shine and lip go on top, so the dots read as inside the glass.
      outline();
      const wall = ctx.createLinearGradient(x0, 0, mouthX, 0);
      wall.addColorStop(0, 'rgba(222,161,147,0.72)'); wall.addColorStop(0.5, 'rgba(222,161,147,0.72)');
      wall.addColorStop(0.69, 'rgba(240,70,62,0.95)'); wall.addColorStop(0.82, 'rgba(240,70,62,0.85)');
      wall.addColorStop(0.95, 'rgba(222,161,147,0.72)'); wall.addColorStop(1, 'rgba(222,161,147,0.72)');
      ctx.strokeStyle = wall; ctx.lineWidth = 1.6; ctx.lineJoin = 'round';
      ctx.stroke();

      ctx.beginPath();
      for (let x = x0 + L * 0.06; x <= x0 + L * 0.9; x += 3) {
        const y = cy - halfAt(x) * 0.8;
        x === x0 + L * 0.06 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(243,230,218,0.16)'; ctx.lineWidth = Math.max(R * 0.035, 1.5); ctx.lineCap = 'round';
      ctx.stroke();

      const lip = N + Math.max(N * 0.32, 4);
      ctx.beginPath();
      ctx.roundRect(x0 + L * LIP[0], cy - lip, L * (LIP[1] - LIP[0]), lip * 2, 4);
      ctx.fillStyle = 'rgba(195,118,96,0.3)'; ctx.fill();
      ctx.strokeStyle = 'rgba(222,161,147,0.8)'; ctx.lineWidth = 1.6; ctx.stroke();
    };

    const fill = () => {
      particles = [];
      const n = L * NECK * R * 2 / 900 / (dot * dot);
      for (let i = 0; i < n; i++) { const p = spawn(x0 + 10 + Math.random() * L * 0.56); p.age = 30; particles.push(p); }
      // The neck starts out already full.
      for (let i = 0; i < n * 0.35; i++) { const p = spawn(x0 + L * (0.6 + Math.random() * 0.36)); p.vx = 0; p.age = 30; particles.push(p); }
    };
    const settle = () => { for (let i = 0; i < 700; i++) step(); paint(); };

    const loop = (now) => {
      open = ease(clamp((now - started - OPEN_AT) / OPEN_FOR, 0, 1));
      step(); paint();
      raf = onScreen ? requestAnimationFrame(loop) : null;
    };

    measure(); fill();
    if (still) settle(); else raf = requestAnimationFrame(loop);

    const onResize = () => {
      // Phones fire this when the address bar hides. Only a new size needs a refill.
      if (canvas.offsetWidth === W && Math.abs(canvas.offsetHeight - H) < 2) return;
      measure(); fill(); if (still) settle();
    };
    window.addEventListener('resize', onResize);
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen && !raf && !still) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [canvasRef]);
}

export default function Hero() {
  const canvasRef = useRef(null);
  const [active, setActive] = useState(false);
  useBottle(canvasRef);

  useEffect(() => {
    const t = setTimeout(() => setActive(true), 120);
    return () => clearTimeout(t);
  }, []);

  const words = ['"I\'m', 'the', <><em>bottleneck</em>."</>];

  return (
    <section className={`hero ${active ? 'is-in' : ''}`}>
      <div className="hero-copy">
        <h1 className="hero-title">
          <span className="hero-quote">
            {words.map((word, i) => (
              <Fragment key={i}>
                <span className="word-wrap">
                  <span className="word-inner" style={{ animationDelay: `${0.3 + i * 0.13}s` }}>{word}</span>
                </span>{' '}
              </Fragment>
            ))}
          </span>
          <span className="hero-fix">And I fix that.</span>
        </h1>

        <p className="hero-sub">
          I'm a <strong>fractional Chief AI Officer</strong> and ops &amp; marketing lead for <span className="nowrap">founder-led</span>{' '}
          agencies. I build the AI agents and systems that run without you in every loop.
        </p>

        <div className="hero-actions">
          <CTAButton>See if we're a fit</CTAButton>
          <a className="hero-link" href="#work">See the work <ArrowRight size={14} strokeWidth={2} /></a>
        </div>
      </div>

      <canvas ref={canvasRef} className="hero-bottle" aria-hidden="true" />
      <div className="hero-fade" aria-hidden="true" />
    </section>
  );
}
