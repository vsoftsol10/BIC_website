import { useEffect, useRef } from 'react';
import { TESTIMONIALS, TESTIMONIALS_SECTION } from '../../data/testimonials';
import ring from '../../assets/images/testimonials/ring.png';

const N = TESTIMONIALS.length;
const STEP = 19; // degrees between cards
const RADIUS = 325;
const MAX = (N * STEP) / 2;
const SPEED = 1 / 3.8; // cards per second
const smooth = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

export default function Testimonials() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    const stage = root.querySelector('.tm__list');
    const cards = [...root.querySelectorAll('.tm__card')];
    const bands = [...root.querySelectorAll('.tm__band')];
    const glow = root.querySelector('.tm__glow');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    // below 1100px the cards are a plain list (see testimonials.css), so the ring animation stays off
    const narrow = window.matchMedia('(max-width: 1023px)');
    let t = 0, speed = 1, target = 1, last = 0, raf = 0, visible = false;

    const draw = (float) => {
      // 1 design pixel in real pixels
      const u = stage.offsetWidth / 250;
      let pulse = 0;
      cards.forEach((card, i) => {
        let a = (i - 2 - t * SPEED) * STEP;
        a = ((((a + MAX) % (N * STEP)) + N * STEP) % (N * STEP)) - MAX;
        const r = (a * Math.PI) / 180;
        const m = Math.abs(a);
        let y = RADIUS * Math.sin(r);
        let x = -100 * (1 - Math.cos(r));
        let rot = 9 * Math.tanh(a / 12);
        if (float) {
          y += 2.4 * Math.sin(t * 1.1 + i * 1.7);
          x += 1.6 * Math.sin(t * 0.8 + i * 2.3);
          rot += 0.7 * Math.sin(t * 0.9 + i * 1.3);
        }
        const o = m <= 33 ? 1 : 1 - smooth((m - 33) / (MAX - 33));
        card.style.opacity = o;
        card.style.zIndex = Math.round(100 - m);
        card.style.transform = `translate3d(${(28 + x) * u}px,${(186 + y) * u}px,0) rotate(${rot}deg) scale(${1 - (0.05 * m) / MAX})`;
        const ty = 189 + y;
        bands[i].style.transform = `translateY(${ty * u}px)`;
        bands[i].firstChild.style.transform = `translateY(${-ty * u}px)`;
        bands[i].style.opacity = o * 0.9;
        pulse = Math.max(pulse, Math.max(0, 1 - m / STEP) ** 2);
      });
      glow.style.opacity = 0.35 + 0.6 * pulse;
      glow.style.transform = `scale(${1 + 0.18 * pulse})`;
    };

    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      speed += (target - speed) * Math.min(1, dt * 5);
      t += dt * speed;
      draw(true);
      raf = requestAnimationFrame(frame);
    };

    const update = () => {
      cancelAnimationFrame(raf);
      if (narrow.matches) {
        cards.forEach((c) => c.removeAttribute('style'));
      } else if (reduced.matches || !visible) {
        draw(false);
      } else {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); });
    io.observe(root);
    const pause = () => { target = 0; };
    const play = () => { target = 1; };
    stage.addEventListener('pointerenter', pause);
    stage.addEventListener('pointerleave', play);
    window.addEventListener('resize', update);
    reduced.addEventListener('change', update);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      stage.removeEventListener('pointerenter', pause);
      stage.removeEventListener('pointerleave', play);
      window.removeEventListener('resize', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  // Phones + tablets: plain readable card list (1 / 2 columns), no animation.
  // lg+: the rotating ring. `--u` is the size of one "design pixel" there: the JS above reads the list
  // width (250 design px) to place the cards, so every size inside the ring is written as calc(var(--u) * N).
  return (
    <section className="isolate w-full overflow-hidden font-sans [--u:1.3px] xl:[--u:1.5px]" id="testimonials" aria-labelledby="tm-title" ref={ref}>
      <div className="mx-auto max-w-[1280px] px-5 py-10 md:px-8 md:py-14 lg:flex lg:items-center lg:justify-center lg:gap-6 lg:py-[calc(var(--u)*50)]">
        <div className="lg:w-[320px] lg:flex-none">
          <h2 id="tm-title" className="text-[28px] leading-[1.2] font-bold text-[#333] md:text-[34px] lg:text-[34px] xl:text-[40px]">
            What Our <em className="text-[#f7941d]">Client</em> <br className="hidden lg:block" />Say About Our <br className="hidden lg:block" />Services
          </h2>
          <p className="mt-3.5 text-[15px] leading-relaxed text-[#555] md:text-base lg:text-sm">{TESTIMONIALS_SECTION.intro}</p>
        </div>

        <div className="relative mt-6 lg:mt-0 lg:ml-[calc(var(--u)*190)]">
          {/* decoration (ring, glow, dot): desktop only */}
          <div className="tm__deco hidden lg:block" aria-hidden="true">
            <img className="absolute top-[calc(var(--u)*10)] left-[calc(var(--u)*-147)] h-[calc(var(--u)*425)] w-[calc(var(--u)*70)] max-w-none" src={ring} alt="" width="70" height="425" loading="lazy" />
            {TESTIMONIALS.map((r) => (
              <div
                className="tm__band absolute top-[calc(var(--u)*10)] left-[calc(var(--u)*-147)] h-[calc(var(--u)*46)] w-[calc(var(--u)*70)] overflow-hidden opacity-0 [mask-image:linear-gradient(transparent,#000_30%,#000_70%,transparent)]"
                key={r.id}
              >
                <img className="block h-[calc(var(--u)*425)] w-[calc(var(--u)*70)] max-w-none" src={ring} alt="" loading="lazy" />
              </div>
            ))}
            <div className="tm__glow absolute top-[calc(var(--u)*194)] left-[calc(var(--u)*-190)] size-[calc(var(--u)*56)] rounded-full bg-[radial-gradient(circle,rgba(247,148,29,0.6),transparent_68%)]" />
            <div className="absolute top-[calc(var(--u)*208)] left-[calc(var(--u)*-174)] h-[calc(var(--u)*28)] w-[calc(var(--u)*24)] rounded-[calc(var(--u)*7)] bg-[linear-gradient(135deg,#fbd3a0,#f39a2e)]" />
          </div>

          <ul className="tm__list m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:relative lg:block lg:h-[calc(var(--u)*460)] lg:w-[calc(var(--u)*250)] lg:overflow-hidden">
            {TESTIMONIALS.map((r) => (
              <li
                className="tm__card box-border rounded-xl bg-white p-3.5 shadow-[0_0_12px_rgba(247,148,29,0.26),0_0_0_1px_rgba(247,148,29,0.12)] lg:absolute lg:top-0 lg:left-0 lg:h-[calc(var(--u)*72)] lg:w-[calc(var(--u)*216)] lg:p-[calc(var(--u)*5)]"
                key={r.id}
              >
                <figure className="m-0 flex gap-3 lg:gap-[calc(var(--u)*9)]">
                  <img className="size-[60px] flex-none rounded-[10px] object-cover lg:size-[calc(var(--u)*61)] lg:rounded-[calc(var(--u)*9)]" src={r.photo} alt={r.name} width="61" height="61" loading="lazy" decoding="async" />
                  <div className="min-w-0 flex-1 font-quick">
                    <figcaption className="flex items-center justify-between border-b border-black/5 pb-1.5 lg:h-[calc(var(--u)*17)] lg:pb-0">
                      <cite className="text-[15px] font-bold whitespace-nowrap text-[#111] not-italic lg:text-[13px] xl:text-[15px]">{r.name}</cite>
                      <span className="flex gap-1 text-[13px] text-[#444] lg:text-[10px] xl:text-xs" role="img" aria-label={`Rated ${r.rating} out of 5${r.google ? ' on Google' : ''}`}>
                        <i className="text-[#c8102e] not-italic">★</i>{r.rating}
                        {r.google && <b className="bg-[conic-gradient(from_-45deg,#ea4335_0_25%,#fbbc05_0_50%,#34a853_0_75%,#4285f4_0)] bg-clip-text font-[Arial,sans-serif] text-transparent">G</b>}
                      </span>
                    </figcaption>
                    <blockquote className="m-0 mt-2 lg:mt-[calc(var(--u)*4)]">
                      <p className="m-0 text-sm leading-normal text-[#555] lg:text-[10.5px] lg:leading-[1.32] xl:text-xs">{r.text}</p>
                    </blockquote>
                  </div>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}