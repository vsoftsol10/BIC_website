import { useEffect, useState } from 'react';

const DESIGN_W = 1440;

// The logo marquee of the prototype, ported 1:1.
// - every row is an endless loop (Web Animations API, linear) built from two identical groups,
//   so moving the track by exactly -50% repeats seamlessly;
// - speed is in design px per second and scales with the screen (never below 45% of the desktop speed);
// - hovering a row eases it to a stop, leaving eases it back to speed (rows are independent, mouse/pen only);
// - the animation pauses while the block is off screen, and the block fades in the first time it is seen;
// - with "reduce motion" nothing moves: the rows are static (see .cl.static in our-clients.css).
// Usage:  const { ref, inView, reduced } = useMarquee(rows);   <div ref={ref} className={...}>
// Markup it expects: ref element > .cl-row > .cl-track > .cl-g (first group is the real one)
export default function useMarquee(rows) {
  const [box, setBox] = useState(null); // callback ref: the effect below runs once the element exists
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!box) return undefined;

    const state = [...box.querySelectorAll('.cl-row')].map((row, i) => {
      const track = row.querySelector('.cl-track');
      return {
        row,
        track,
        g1: track.querySelector('.cl-g'),
        speed: rows[i].speed,
        dir: rows[i].dir,
        phase: rows[i].phase,
        anim: null,
        rate: 1,
        target: 1,
      };
    });

    let visible = true;
    let raf = 0;
    let last = 0;
    let resizeFrame = 0;

    const retime = (r) => {
      const w = r.g1.offsetWidth;
      if (!w) return;
      const scale = Math.max(box.clientWidth / DESIGN_W, 0.45);
      const dur = (w / (r.speed * scale)) * 1000;
      if (!r.anim) {
        const from = r.dir < 0 ? 'translate3d(0,0,0)' : 'translate3d(-50%,0,0)';
        const to = r.dir < 0 ? 'translate3d(-50%,0,0)' : 'translate3d(0,0,0)';
        r.anim = r.track.animate([{ transform: from }, { transform: to }], {
          duration: dur,
          iterations: Infinity,
          easing: 'linear',
        });
        r.anim.currentTime = r.phase * dur;
      } else {
        const p = r.anim.effect.getComputedTiming().progress || 0;
        r.anim.effect.updateTiming({ duration: dur });
        r.anim.currentTime = p * dur;
      }
      r.anim.playbackRate = Math.max(r.rate, 0.0001);
    };

    const apply = () => {
      state.forEach((r) => {
        if (!r.anim) return;
        if (!visible || r.rate <= 0) {
          if (r.anim.playState === 'running') r.anim.pause();
        } else {
          r.anim.playbackRate = r.rate;
          if (r.anim.playState !== 'running') r.anim.play();
        }
      });
    };

    // eases each row's speed toward its target (0 while hovered, 1 otherwise)
    const loop = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      let busy = false;
      state.forEach((r) => {
        r.rate += (r.target - r.rate) * (1 - Math.exp(-dt * 6));
        if (Math.abs(r.target - r.rate) < 0.004) r.rate = r.target;
        if (r.rate !== r.target) busy = true;
      });
      apply();
      if (busy) raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const cleanups = [];
    if (!reduced) {
      state.forEach((r) => {
        const enter = (e) => {
          if (e.pointerType !== 'touch') {
            r.target = 0;
            kick();
          }
        };
        const leave = (e) => {
          if (e.pointerType !== 'touch') {
            r.target = 1;
            kick();
          }
        };
        r.row.addEventListener('pointerenter', enter);
        r.row.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          r.row.removeEventListener('pointerenter', enter);
          r.row.removeEventListener('pointerleave', leave);
        });
      });
      state.forEach(retime);
      apply();
    }

    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) setInView(true);
      apply();
    });
    io.observe(box);

    const ro = new ResizeObserver(() => {
      if (reduced || resizeFrame) return;
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = 0;
        state.forEach(retime);
        apply();
      });
    });
    ro.observe(box);

    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeFrame);
      cleanups.forEach((fn) => fn());
      state.forEach((r) => r.anim && r.anim.cancel());
    };
  }, [box, rows, reduced]);

  return { ref: setBox, inView, reduced };
}
