"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { scrollDistance } from "./scrollDistance";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import s from "./Journey.module.css";

import { Backwater, experiences, sail } from "./Backwater";
import { Property } from "./Property";
const routes = ["Traditional Marriage", "Staycation", "Photography Location"];
const stories = [
  [
    "Traditional Marriage",
    "The heritage courtyard lit up with warm fairy lights made our outdoor wedding feel magical and deeply rooted in Kerala.",
    "WhatsApp Image 2026-12-18 at 12.02.26 PM.jpeg",
  ],
  [
    "Staycation",
    "Waking up to birdsong and green palms in Mayyil was the quiet reset our family needed.",
    "WhatsApp Image 2026-12-18 at 12.02.25 PM (2).jpeg",
  ],
  [
    "Photography Location",
    "Every corner—from the laterite pathways to the red-tiled veranda—gave us effortless frames for our shoot.",
    "WhatsApp Image 2026-12-18 at 12.02.27 PM.jpeg",
  ],
];
function today() {
  const now = new Date();
  return new Date(now.valueOf() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}
function enquire(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const message = encodeURIComponent(
    "Hello Meridian Greenery, I’m " +
      String(data.get("name")).trim() +
      ". Could you share availability and pricing for " +
      data.get("destination") +
      (data.get("experience") && data.get("experience") !== data.get("destination")
        ? " (" + data.get("experience") + ")"
        : "") +
      " on " +
      data.get("date") +
      " for " +
      data.get("people") +
      " guest(s)?",
  );
  const submitter = (event.nativeEvent as SubmitEvent).submitter?.getAttribute(
    "value",
  );
  if (submitter === "call") {
    window.location.href = "tel:+917594860444";
  } else {
    window.open(
      "https://wa.me/917594860444?text=" + message,
      "_blank",
      "noopener,noreferrer",
    );
  }
}

export default function Journey() {
  const root = useRef<HTMLDivElement>(null);
  const mobileBooking = useRef<gsap.core.Timeline | null>(null);
  const pass = useRef<HTMLFormElement>(null);
  const [minimum, setMinimum] = useState("");
  useEffect(() => {
    setMinimum(today());
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const node = root.current!;
    const form = pass.current!;
    const q = gsap.utils.selector(node);
    media.add(
      "(prefers-reduced-motion: no-preference) and (min-height:331px)",
      () => sail(node),
      node,
    );
    media.add(
      {
        active:
          "(prefers-reduced-motion: no-preference) and (min-height: 640px) and (min-width: 350px)",
        wide: "(min-width:800px)",
        phone: "(prefers-reduced-motion: no-preference) and (max-width:799px)",
      },
      (ctx) => {
        if (!ctx.conditions?.active && !ctx.conditions?.phone) return;
        const mobile = window.innerWidth < 800;
        function scene(name: string, length: number) {
          return gsap.timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: q("." + name)[0],
              id: name,
              pin: true,
              start: "top top",
              end: scrollDistance(mobile ? length * 0.75 : length),
              scrub: mobile ? 0.22 : 0.5,
              invalidateOnRefresh: true,
            },
          });
        }
        if (ctx.conditions?.active) {
          const about = scene(s.about, 215);
          about
            .from("." + s.water, { scale: 1.35, duration: 2 }, 0)
            .from(
              "." + s.info,
              { xPercent: (i) => (i ? 150 : -150), duration: 1 },
              0.89,
            )
            .from(
              "." + s.count,
              {
                textContent: 0,
                snap: { textContent: 1 },
                stagger: 0.12,
                duration: 0.85,
              },
              1.52,
            )
            .to("." + s.copy, { yPercent: -130, duration: 1 }, 2.77)
            .from("." + s.notes, { yPercent: 120, duration: 1.04 }, 2.78)
            .from(
              "." + s.quote,
              {
                yPercent: mobile ? 40 : 90,
                rotation: (i) => (i % 2 ? -4 : 4),
                stagger: 0.16,
                duration: 1.05,
              },
              2.9,
            )
            .to({}, { duration: 0.58 });
        }
        const booking = gsap.timeline({
          paused: true,
          defaults: { ease: "power2.inOut" },
        });
        booking.from(
          "." + s.box,
          {
            y: 90,
            scale: 0.72,
            autoAlpha: 0,
            duration: 0.62,
            ease: "power2.out",
          },
          0,
        );
        const bookingTitle =
          "." + s.booking + " > h2, ." + s.booking + " > ." + s.label;
        booking.to(
          bookingTitle,
          { y: () => -innerHeight * 0.3, duration: 0.56 },
          0.32,
        );
        form.inert = true;

        booking
          .fromTo(
            form,
            { visibility: "hidden" },
            { visibility: "visible", duration: 0.01 },
            1.57,
          )
          .to(
            "." + s.box,
            { yPercent: 32, rotation: 0, duration: 1 },
            0.35,
          )
          .fromTo(
            "." + s.lid,
            { rotationX: 0 },
            { rotationX: 136, duration: 1.2 },
            0.5,
          )
          .to(
            "." + s.item,
            {
              xPercent: (i) => [-62, 58, -34][i],
              yPercent: (i) => [-52, -41, 32][i],
              rotation: (i) => [-21, 18, 9][i],
              stagger: 0.11,
              duration: 1,
            },
            0.85,
          )
          .to(
            "." + s.box,
            {
              yPercent: 7,
              scale: () =>
                Math.min(
                  2,
                  Math.max(
                    1.14,
                    (form.offsetWidth * 1.2) / q("." + s.box)[0].offsetWidth,
                  ),
                ),
              duration: 1.9,
            },
            1.8,
          )
          .fromTo(
            form,
            {
              scale: mobile ? 0.38 : 0.28,
              rotation: -9,
              y: () => innerHeight * 0.16,
              clipPath: "inset(0% 0% 70% 0% round 16px)",
            },
            {
              scale: 1,
              rotation: 0,
              y: 0,
              clipPath: "inset(0% 0% 0% 0% round 16px)",
              duration: 1.95,
              ease: "back.out(1.15)",
            },
            1.8,
          )
          .from(
            "." + s.details,
            { y: 150, clipPath: "inset(0 0 100% 0)", duration: 0.7 },
            3.4,
          )
          .to({}, { duration: 0.42 });
        booking.eventCallback("onUpdate", () => {
          const hidden = booking.time() < 3.6;
          if (form.inert !== hidden) form.inert = hidden;
        });
        mobileBooking.current = booking;
        booking.timeScale(1.22);
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
              observer.disconnect();
              booking.play();
            }
          },
          { threshold: 0.3 },
        );
        observer.observe(q("." + s.booking)[0]);
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
        return () => {
          observer?.disconnect();
          mobileBooking.current = null;
          form.inert = false;
        };
      },
      node,
    );
    return () => media.revert();
  }, []);
  function skip() {
    mobileBooking.current?.progress(1);
    const trigger = ScrollTrigger.getById(s.booking);
    if (trigger) {
      trigger.getTween()?.progress(1);
      window.scrollTo(0, trigger.end);
      ScrollTrigger.update();
      trigger.getTween()?.progress(1);
    } else pass.current?.scrollIntoView({ block: "center" });
    pass.current!.inert = false;
    pass.current
      ?.querySelector<HTMLInputElement>("input[name=name]")
      ?.focus({ preventScroll: true });
  }
  return (
    <div ref={root} className={s.root}>
      <button className={s.skip} onClick={skip}>
        Skip to booking form
      </button>
      <Backwater
        choose={(name, destination) => {
          const form = pass.current!;
          form.querySelector("select")!.value = destination;
          form.querySelector<HTMLInputElement>("[name=experience]")!.value =
            name;
          skip();
        }}
      />
      <Property
        choose={(name, destination) => {
          const form = pass.current!;
          form.querySelector("select")!.value = destination;
          form.querySelector<HTMLInputElement>("[name=experience]")!.value =
            name;
          skip();
        }}
      />{" "}
      <div
        role="region"
        aria-label="About us and testimonials"
        className={s.about}
      >
        <div className={s.lake}>
          <div className={s.water} />
        </div>
        <div className={s.copy}>
          <div className={s.info}>
            <div className={s.label}>04　 /　 About us</div>
            <h2>
              Rooted in <i>Kerala</i>
            </h2>
            <p>
              At Meridian Greenery in Mayyil, Kannur, we invite you to slow down
              and celebrate life’s finest moments—from traditional marriages and
              peaceful staycations to scenic photography shoots.
            </p>
          </div>
          <div className={s.info}>
            <h3>Why choose us?</h3>
            <p>
              Choose a short escape by landscape and pace. Compare the days
              you’ll need, then speak directly with our team about your dates.
            </p>
            <div className={s.stats}>
              {[
                [routes.length, "Core services"],
                [9, "Property views"],
                [2, "Contact lines"],
              ].map(([n, title]) => (
                <div key={title}>
                  <span className={s.count}>{n}</span>
                  {title}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={s.notes}>
          <div className={s.label}>Sample testimonials</div>
          <h2>
            Guest <i>stories</i>
          </h2>
          <div className={s.stories}>
            {stories.map(([place, text, photo]) => (
              <blockquote className={s.quote} key={place}>
                <div
                  style={{
                    backgroundImage: `url("${encodeURI("/propertu/" + photo)}")`,
                  }}
                />
                <p>
                  “{text}”<cite>{place}</cite>
                </p>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
      <div
        role="region"
        aria-label="Contact and trip booking"
        className={s.booking}
      >
        <div className={s.label}>05　 /　 Contact &amp; booking</div>
        <h2>
          Plan your <i>escape</i>
        </h2>
        <div className={s.box} aria-hidden="true">
          <div className={s.item} />
          <div className={s.item} />
          <div className={s.item} />
          <div className={s.lid} />
        </div>
        <form
          ref={pass}
          className={s.pass}
          onSubmit={enquire}
          aria-label="Trip booking enquiry"
        >
          <input type="hidden" name="experience" />
          <div className={s.stub}>
            <div className={s.label}>Meridian Greenery　 /　 Kannur</div>
            <div className={s.code} />
          </div>
          <div className={s.fields}>
            <label>
              Full name
              <input
                required
                pattern=".*\S.*"
                maxLength={90}
                name="name"
                autoComplete="name"
                placeholder="Your name"
              />
            </label>
            <label>
              Service
              <select
                name="destination"
                onChange={(e) => {
                  const field =
                    e.currentTarget.form?.querySelector<HTMLInputElement>(
                      "[name=experience]",
                    );
                  if (field) field.value = "";
                }}
              >
                {routes.map((place) => (
                  <option key={place}>{place}</option>
                ))}
              </select>
            </label>
            <label>
              Event / Check-in date
              <input
                required
                type="date"
                name="date"
                min={minimum}
                onFocus={() => setMinimum(today())}
              />
            </label>
            <label>
              Guests
              <input
                required
                name="people"
                type="number"
                min="1"
                defaultValue="2"
              />
            </label>
            <button type="submit" value="chat">
              WhatsApp enquiry ↗
            </button>
            <button type="submit" value="call">
              Call +91 75948 60444 ↗
            </button>
          </div>
          <div className={s.hint}>
            Send your enquiry directly on WhatsApp or call us for availability
            and dates.
          </div>
        </form>
        <div className={s.details}>
          Meridian Greenery · Pazhayashupathri, Aaram Mile, Mayyil, Kannur,
          Kerala - 670602
          <div>
            <a href="tel:+917594860444">+91 75948 60444</a>　 /　{" "}
            <a href="tel:+917592836555">+91 75928 36555</a>
          </div>
        </div>
      </div>
    </div>
  );
}
