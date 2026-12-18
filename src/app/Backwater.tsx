import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import c from "./Backwater.module.css";

export const experiences = [
  [
    "Traditional Marriage",
    "propertu/WhatsApp Image 2026-12-18 at 12.02.25 PM.jpeg",
    "Traditional Marriage",
  ],
  [
    "Staycation",
    "propertu/WhatsApp Image 2026-12-18 at 12.02.25 PM (2).jpeg",
    "Staycation",
  ],
  [
    "Photography Location",
    "propertu/WhatsApp Image 2026-12-18 at 12.02.25 PM (1).jpeg",
    "Photography Location",
  ],
  [
    "Nikah & Reception",
    "propertu/WhatsApp Image 2026-12-18 at 12.02.28 PM (1).jpeg",
    "Traditional Marriage",
  ],
  [
    "Heritage Courtyard",
    "propertu/WhatsApp Image 2026-12-18 at 12.02.26 PM (1).jpeg",
    "Staycation",
  ],
];

export function Backwater({
  choose,
}: {
  choose: (experience: string, destination: string) => void;
}) {
  return (
    <div className={c.scene} role="region" aria-label="Travel experiences">
      <div aria-hidden="true" className={c.landscape}>
        <div className={c.bank}>
          <div className={c.water} />
        </div>
        <div className={c.vessel}>
          <div className={c.hull} />
          <canvas className={c.surface} width="1200" height="190" />
        </div>
        <div className={c.palm} />
      </div>
      <div className={c.content}>
        <div className={c.title}>
          <h2>
            Beyond Destinations, <i>Discover Experiences.</i>
          </h2>
          <p>
            Meridian Greenery, Mayyil — crafted for traditional marriages,
            peaceful staycations, and timeless photography.
          </p>
        </div>
        <div className={c.list}>
          {experiences.map(([name, photo, destination]) => (
            <button
              key={name}
              type="button"
              className={c.choice}
              onClick={() => choose(name, destination)}
              style={{
                backgroundImage:
                  `linear-gradient(0deg,#101409e6,transparent 84%),url("${encodeURI("/" + photo)}")`,
              }}
            >
              <span>{name}</span>
              <span className={c.action}>Book now ↗</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Render the mirrored hull in narrow strips. All wave phases are functions
// of scroll position, so pausing or reversing scroll also stops or reverses water.
function surface(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  const image = new Image();
  image.src = "/boat.webp";
  let phase = 0;
  function paint(progress: number) {
    phase = progress;
    if (!ctx || !image.naturalWidth) return;
    const t = progress * Math.PI * 10;
    ctx.clearRect(0, 0, 1200, 190);
    for (let y = 0; y < 176; y += 2) {
      const dx =
        (1 + y * 0.075) *
        (Math.sin(y * 1.6 + t) + Math.sin(0.42 * y - t) * 0.8);
      ctx.globalAlpha = 0.64 * (1 - y / 176) ** 1.7;
      ctx.drawImage(
        image,
        0,
        image.height * (1 - (y + 2) / 176),
        image.width,
        (image.height * 2) / 176,
        dx,
        10 + y,
        900,
        2,
      );
    }
    ctx.globalAlpha = 1;
    const shadow = ctx.createRadialGradient(460, 0, 0, 460, 0, 440);
    shadow.addColorStop(0, "#081708bf");
    shadow.addColorStop(1, "#08170800");
    ctx.save();
    ctx.translate(0, 12);
    ctx.scale(1, 0.035);
    ctx.fillStyle = shadow;
    ctx.fillRect(0, -440, 920, 880);
    ctx.restore();
    for (let i = 0; i < 380; i++) {
      const f = (i * 0.618 + progress * 0.7) % 1;
      const x = 78 + f * 1110;
      const swell = Math.max(0, f - 0.69);
      const y =
        10 + Math.sin(i * 81.4 + t * 0.35) * (2 + swell * 65) + swell * 37;
      ctx.globalAlpha =
        (0.18 + 0.35 * Math.abs(Math.cos(i * 28 + t))) *
        Math.min(1, (1 - f) * 6);
      ctx.fillStyle = i % 4 ? "#fff5d7" : "#123f39";
      ctx.fillRect(x, y, 3 + Math.sin(i * 72 + t) * 3 + f * 12, 1.4);
    }
    ctx.globalAlpha = 1;
  }
  image.onload = () => paint(phase);
  return paint;
}

export function sail(root: HTMLElement) {
  const scene = root.querySelector<HTMLElement>("." + c.scene)!;
  const vessel = scene.querySelector<HTMLElement>("." + c.vessel)!;
  const draw = surface(scene.querySelector("canvas")!);
  const cards = scene.querySelectorAll<HTMLButtonElement>("." + c.choice);
  const intro = gsap.timeline({ paused: true });
  intro.from(scene.querySelectorAll("." + c.title + " > *"), {
    autoAlpha: 0,
    y: 24,
    filter: "blur(4px)",
    duration: 0.6,
    stagger: 0.18,
    ease: "power2.out",
  });
  cards.forEach((card, i) => {
    const centerX = () =>
      (scene.clientWidth - card.offsetWidth) / 2 - card.offsetLeft;
    const centerY = () =>
      (scene.clientHeight - card.offsetHeight) / 2 - card.offsetTop;
    const zoom = () =>
      Math.min(
        1.36,
        (scene.clientWidth * 0.97) / card.offsetWidth,
        (scene.clientHeight * 0.73) / card.offsetHeight,
      );
    const start = 0.56 + i * 1.28;
    intro
      .fromTo(
        card,
        {
          x: centerX,
          y: () => centerY() + Math.min(95, scene.clientHeight * 0.12),
          scale: 0.65,
          autoAlpha: 0,
          rotation: -3,
          filter: "blur(4px)",
        },
        {
          x: centerX,
          y: centerY,
          scale: zoom,
          autoAlpha: 1,
          rotation: 0,
          filter: "blur(0px)",
          duration: 0.52,
          ease: "power3.out",
          force3D: true,
        },
        start,
      )
      .to(
        card,
        { x: 0, y: 9, scale: 1, duration: 0.62, ease: "power2.inOut" },
        start + 0.72,
      )
      .to(card, { y: -4, duration: 0.19, ease: "sine.out" }, start + 1.34)
      .to(card, { y: 0, duration: 0.22, ease: "sine.inOut" }, start + 1.53);
  });

  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    paused: true,
  });
  const el = (name: string) => scene.querySelectorAll("." + name);

  timeline
    .from(el(c.landscape), { scale: 1.13, duration: 15, ease: "power2.out" }, 0)
    .fromTo(el(c.bank), { xPercent: -2 }, { xPercent: 2, duration: 80 }, 0)
    .to(el(c.water), { xPercent: 1.8, yPercent: -0.65, duration: 80 }, 0)
    .to(el(c.palm), { xPercent: 32, yPercent: -13, duration: 80 }, 0)
    .fromTo(
      vessel,
      {
        x: () => -scene.clientWidth - vessel.offsetWidth - 8,
        scaleX: -1,
      },
      {
        x: 8,
        duration: 60,
        force3D: true,
        onUpdate() {
          const f = this.progress();
          gsap.set(vessel, {
            y: Math.sin(f * Math.PI * 8) * 2.1,
            rotation: 0.16 * Math.sin(f * 21),
          });
          draw(f);
        },
      },
      15,
    )
    .to(el(c.surface), { opacity: 0, duration: 6 }, 69);
  const crossingSeconds = 10;
  timeline.timeScale(60 / crossingSeconds);
  timeline.call(
    () => {
      intro.play(0);
    },
    [],
    75,
  );

  let locked = false;
  let done = false;
  let lockY = 0;

  const blockScroll = (e: Event) => {
    if (locked) e.preventDefault();
  };
  const blockKeys = (e: KeyboardEvent) => {
    if (
      locked &&
      ["Space", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "End", "Home"].includes(
        e.code,
      )
    ) {
      e.preventDefault();
    }
  };
  const clampScroll = () => {
    if (locked && Math.abs(window.scrollY - lockY) > 1) {
      window.scrollTo(0, lockY);
    }
  };

  function unlock() {
    if (!locked) return;
    locked = false;
    window.removeEventListener("wheel", blockScroll);
    window.removeEventListener("touchmove", blockScroll);
    window.removeEventListener("keydown", blockKeys);
    window.removeEventListener("scroll", clampScroll);
  }

  intro.eventCallback("onComplete", () => {
    done = true;
    unlock();
  });

  const st = ScrollTrigger.create({
    trigger: scene,
    id: "backwater",
    start: "top top",
    onEnter: () => {
      if (done) return;
      lockY = st.start;
      locked = true;
      window.scrollTo(0, lockY);
      window.addEventListener("wheel", blockScroll, { passive: false });
      window.addEventListener("touchmove", blockScroll, { passive: false });
      window.addEventListener("keydown", blockKeys);
      window.addEventListener("scroll", clampScroll);
      timeline.play(0);
    },
  });

  return unlock;
}
