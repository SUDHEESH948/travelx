"use client";
import { useRef, useState } from "react";
import p from "./Property.module.css";

const offerings = [
  {
    title: "Traditional Marriage",
    subtitle: "Heritage Venue",
    description:
      "Celebrate timeless Kerala weddings amidst lush greenery, traditional architecture, and serene outdoor spaces.",
  },
  {
    title: "Staycation",
    subtitle: "Peaceful Retreat",
    description:
      "Unwind in tranquil surroundings with comfortable stays, fresh Malabar air, and warm hospitality in Kannur.",
  },
  {
    title: "Photography Location",
    subtitle: "Scenic Backdrops",
    description:
      "Picture-perfect natural frames for pre-wedding shoots, portraits, and editorial photography all day long.",
  },
] as const;

const propertyImages = [
  "WhatsApp Image 2026-12-18 at 12.02.25 PM.jpeg",
  "WhatsApp Image 2026-12-18 at 12.02.25 PM (1).jpeg",
  "WhatsApp Image 2026-12-18 at 12.02.25 PM (2).jpeg",
  "WhatsApp Image 2026-12-18 at 12.02.26 PM.jpeg",
  "WhatsApp Image 2026-12-18 at 12.02.26 PM (1).jpeg",
  "WhatsApp Image 2026-12-18 at 12.02.27 PM.jpeg",
  "WhatsApp Image 2026-12-18 at 12.02.27 PM (1).jpeg",
  "WhatsApp Image 2026-12-18 at 12.02.28 PM.jpeg",
  "WhatsApp Image 2026-12-18 at 12.02.28 PM (1).jpeg",
];

export function Property({
  choose,
}: {
  choose: (experience: string, destination: string) => void;
}) {
  const lightbox = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div
      className={p.property}
      role="region"
      aria-label="Meridian Greenery property showcase"
    >
      <div className={p.inner}>
        <div className={p.header}>
          <div className={p.label}>03　 /　 Our Property</div>
          <h2>
            Meridian <i>Greenery</i>
          </h2>
          <p className={p.address}>
            Pazhayashupathri, Aaram Mile, Mayyil, Kannur, Kerala - 670602
          </p>
          <div className={p.contacts}>
            <a href="tel:+917594860444">+91 75948 60444</a>
            <span aria-hidden="true">·</span>
            <a href="tel:+917592836555">+91 75928 36555</a>
          </div>
        </div>

        <div className={p.offerings}>
          {offerings.map((item) => (
            <div key={item.title} className={p.offeringCard}>
              <span className={p.offeringSub}>{item.subtitle}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <button
                type="button"
                className={p.enquireBtn}
                onClick={() => choose(item.title, item.title)}
              >
                Book / Enquire ↗
              </button>
            </div>
          ))}
        </div>

        <div className={p.gallery}>
          {propertyImages.map((file, idx) => (
            <button
              key={file}
              type="button"
              className={p.photoBtn}
              aria-label={`View Meridian Greenery photo ${idx + 1}`}
              onClick={() => {
                setActiveIndex(idx);
                lightbox.current?.showModal();
              }}
            >
              <img
                src={encodeURI("/propertu/" + file)}
                alt={`Meridian Greenery property view ${idx + 1}`}
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={lightbox}
        className={p.lightbox}
        onClick={(e) => {
          if (e.target === lightbox.current) lightbox.current.close();
        }}
      >
        <div className={p.lightboxBody}>
          <button
            type="button"
            className={p.closeBtn}
            aria-label="Close photo preview"
            onClick={() => lightbox.current?.close()}
          >
            ×
          </button>
          <img
            src={encodeURI("/propertu/" + propertyImages[activeIndex])}
            alt={`Meridian Greenery property view ${activeIndex + 1}`}
          />
          <div className={p.lightboxNav}>
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (activeIndex - 1 + propertyImages.length) %
                    propertyImages.length,
                )
              }
            >
              ← Prev
            </button>
            <span>
              {activeIndex + 1} / {propertyImages.length}
            </span>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((activeIndex + 1) % propertyImages.length)
              }
            >
              Next →
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
