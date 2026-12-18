"use client";
import { useLayoutEffect, useRef, useState } from "react";
import Journey from './Journey';
import gsap from "gsap";
import { scrollDistance } from "./scrollDistance";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Width, distance from the nearest edge, elevation from top, height, opacity.
const clouds = [
  [30, -13, 12, 15, 0.78],
  [35, -10, 21, 19, 0.91],
  [44, -26, 28, 25, 1],
  [28, 5, 36, 12, 0.64],
  [53, -25, 39, 24, 0.95],
  [40, 2, 51, 15, 0.84],
  [56, -13, 58, 12, 0.65],
  [25, 14, 44, 10, 0.54],
  [29, -9, 10, 15, 0.72],
  [44, -23, 15, 24, 0.99],
  [33, -7, 25, 18, 0.96],
  [47, -22, 28, 25, 1],
  [33, 2, 35, 15, 0.76],
  [50, -16, 39, 22, 0.98],
  [41, 5, 49, 17, 0.79],
  [54, -20, 51, 19, 0.93],
  [49, -3, 59, 11, 0.7],
] as const;
const trips = [
  [
    "Traditional Marriage",
    "Heritage Venue",
    "Mayyil, Kannur",
    "Host timeless traditional marriages and outdoor receptions in our lush heritage courtyard adorned with warm lights and floral decor.",
    "WhatsApp Image 2026-12-18 at 12.02.26 PM.jpeg",
  ],
  [
    "Staycation",
    "Peaceful Retreat",
    "Kannur",
    "Unwind in our traditional Kerala heritage home surrounded by lush greenery, fresh Malabar air, and calm countryside views.",
    "WhatsApp Image 2026-12-18 at 12.02.25 PM (2).jpeg",
  ],
  [
    "Photography Location",
    "Scenic Backdrops",
    "Full-Day",
    "Capture pre-wedding, bridal, and editorial portraits across our red-tiled heritage facade, garden pathways, and golden-lit lawns.",
    "WhatsApp Image 2026-12-18 at 12.02.28 PM.jpeg",
  ],
  [
    "Nikah & Celebrations",
    "Evening Venue",
    "Mayyil",
    "Celebrate intimate Nikah ceremonies, engagements, and family gatherings under illuminated palms and curated stage backdrops.",
    "WhatsApp Image 2026-12-18 at 12.02.27 PM (1).jpeg",
  ],
];
const contact = "https://wa.me/917594860444";
export default function Home() {
  const stage = useRef<HTMLElement>(null),
    dialog = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState(0);
  const [playClouds, setPlayClouds] = useState(false);
  const [packages, setPackages] = useState(false);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      {
        mobile: "(max-width: 760px)",
        desktop: "(min-width: 761px)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { mobile, reduce } = ctx.conditions!;
        const t = gsap.timeline({
          defaults: { ease: "power1.inOut" },
          scrollTrigger: {
            id: "tour",
            trigger: stage.current,
            pin: true,
            scrub: reduce ? true : 0.45,
            start: "top top",
            end: reduce ? "+=100" : scrollDistance(400),
            invalidateOnRefresh: true,
            onUpdate: (self) => setPackages(self.progress > 0.65),
          },
        });
        gsap.set(".card", { xPercent: -50, yPercent: -50 });
        t.to(".clouds", {opacity:0,duration:.8,ease:"power1.in"},1.1)
          .to(".guest", { yPercent: -58, scale: 1.15, duration: 2.3 }, 0)
          .to(".guest,.intro,.cue", { opacity: 0, duration: 0.65 }, 1.22)
          .to(".intro", { yPercent: -50, duration: 1 }, 0.9)
          .to(".veil", { opacity: 1, duration: 1.35 }, 1.15)
          .to(".heading", { opacity: 1, y: 0, duration: 0.8 }, 2);
        trips.forEach((_, i) => {
          const card = ".c" + i;
          t.to(card, { scale: 1.08, yPercent: -57, duration: 0.52 }, i * 0.22)
            .to(
              card + " .photo",
              { clipPath: "inset(0% round 0%)", scale: 1, duration: 0.65 },
              i * 0.22,
            )
            .to(
              card,
              { left: i < 2 ? "-18%" : "118%", opacity: 0, duration: 0.7 },
              1.28,
            )
            .set(
              card,
              {
                width: mobile ? "43vw" : "21vw",
                height: mobile ? "29svh" : "49svh",
                top: mobile ? (i % 2 ? "73%" : "41%") : "57%",
                scale: 1,
                yPercent: -50,
                "--radius": "22px",
                padding: 0,
              },
              2,
            )
            .fromTo(
              card + " .photo",
              { scale: 1.45, clipPath: "inset(9% round 40%)" },
              {
                scale: 1,
                clipPath: "inset(0% round 0%)",
                duration: 1.12,
                immediateRender: false,
              },
              2,
            )
            .to(
              card,
              {
                left: (mobile ? (i < 2 ? 27 : 73) : 15.5 + i * 23) + "%",
                opacity: 1,
                duration: 1,
              },
              2 + 0.07 * (i % 2),
            )
            .to(card + " .caption", { opacity: 1, duration: 0.48 }, 2.6);
        });
        if (reduce) {
          t.getChildren().forEach((child) => child.duration(0).startTime(0.5));
          t.to({}, { duration: 0.5 }, 0.5);
        }
      },
      stage,
    );
    return () => media.revert();
  }, []);
  function jump(end: boolean) {
    const tour = ScrollTrigger.getById("tour");
    window.scrollTo({
      top: end ? tour?.end : 0,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  const trip = trips[selected];
  return (
    <main>
      <section ref={stage}>
        <div className="clouds" data-playing={playClouds} aria-hidden="true">
        {clouds.map(([width, inset, top, height, opacity], i) => {
          const side = i < 8 ? "left" : "right";
          const duration = 30 + (i * 7) % 17;
          const start = side === "left" ? inset : 100 - inset - width;
          const phase = (100 - start) / (100 + width);
          return (
            <div
              key={i}
              aria-hidden="true"
              data-side={side}
              className="cloud"
              style={{
                width: width + "%",
                animationDuration: duration + "s",
                animationDelay: -duration * phase + "s",
                top: top + "%",
                height: height + "%",
                opacity,
              }}
            />
          );
        })}</div>
        <div className="veil" />
        <header>
          <button
            className="logo"
            aria-label="Meridian Greenery Pvt Ltd home"
            onClick={() => jump(false)}
          />
          <nav>
            <button aria-current={!packages} onClick={() => jump(false)}>
              Home
            </button>
            <button aria-current={packages} onClick={() => jump(true)}>
              Packages
            </button>
            <a href={contact}>Contact</a>
          </nav>
          <a className="plan" href={contact}>
            Plan a trip <span>↗</span>
          </a>
        </header>
        <div className="intro">
          <small>Meridian Greenery</small>
          <h1>
            Discover <i>Kerala</i>
          </h1>
        </div>
        <div className="heading">
          <small>Meridian Greenery · Kannur</small>
          <h2>
            Signature <i>experiences</i>
          </h2>
        </div>
        {trips.map(([name, theme, time, , photo], i) => (
          <button
            key={name}
            className={"card c" + i}
            aria-label={"View " + name}
            onClick={() => {
              select(i);
              dialog.current?.showModal();
            }}
          >
            <span className="glass">
              <span
                className="photo"
                style={{
                  backgroundImage: `url("${encodeURI("/propertu/" + photo)}")`,
                }}
              />
              <span className="caption">
                <em>
                  {theme} · {time}
                </em>
                {name}
                <b>↗</b>
              </span>
            </span>
          </button>
        ))}
        <div className="guest" />
        {!packages && <button type="button" className="cloudControl" onClick={()=>setPlayClouds(!playClouds)}>{playClouds ? "Pause clouds" : "Play clouds"}</button>}
        <button
          className="cue"
          tabIndex={packages ? -1 : 0}
          onClick={() => jump(true)}
        >
          <span>↓</span>Scroll to explore
        </button>
      </section>
      <dialog
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <article>
          <div
            className="cover"
            style={{
              backgroundImage: `url("${encodeURI("/propertu/" + trip[4])}")`,
            }}
          />
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            ×
          </button>
          <em>
            {trip[1]} · {trip[2]}
          </em>
          <h2>{trip[0]}</h2>
          <p>{trip[3]}</p>
          <a href={contact} target="_blank" rel="noopener noreferrer">
            Enquire with Meridian Greenery ↗
          </a>
        </article>
      </dialog>
      <Journey />
    </main>
  );
}






