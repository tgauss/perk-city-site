"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Arrow from "./Arrow";

const subscribe = () => () => {};
const views = [
  {
    key: "guide",
    label: "The local guide",
    title: (
      <>
        Local stories.
        <br />
        <em>Room to explore.</em>
      </>
    ),
    text: "Editorial features turn a list of names into places to know, people to meet and plans worth making.",
    image: "guide.webp",
    width: 710,
    height: 732,
    alt: "Actual guide result: Coffee at Rosetta Hall, featuring Chamber members",
    href: "https://www.bouldernow.com/boulder-co/guide/a94c9847-98b2-470e-a00f-deb04f27c134",
    action: "Read the local guide",
  },
  {
    key: "search",
    label: "Smart search",
    title: (
      <>
        Find the right place.
        <br />
        <em>Then get to know it.</em>
      </>
    ),
    text: "Search businesses, events, offers and guides together. Relevant Chamber members receive priority and a more prominent presence.",
    image: "business.webp",
    width: 710,
    height: 722,
    alt: "Actual search result: OZO Coffee East Pearl with its Chamber membership",
    href: "https://www.bouldernow.com/boulder-co/find?q=coffee",
    action: "Explore coffee in Boulder",
  },
  {
    key: "events",
    label: "What’s happening",
    title: (
      <>
        A calendar that
        <br />
        <em>gets people out.</em>
      </>
    ),
    text: "See what’s on, where it’s happening and the local business behind it. Make a plan from one useful place.",
    image: "event.webp",
    width: 768,
    height: 816,
    alt: "Actual December 2026 event card: Holiday Magic Fayre at Niwot Hall",
    href: "https://www.bouldernow.com/boulder-co/events",
    action: "Open the current calendar",
  },
];
export default function ProductTour() {
  const enhanced = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [selected, setSelected] = useState(0);
  const controls = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <div className="product-tour">
      <div
        className="tour-tabs"
        role="tablist"
        aria-label="Explore the platform"
        hidden={!enhanced}
      >
        {views.map((v, i) => (
          <button
            type="button"
            role="tab"
            key={v.key}
            id={`tab-${v.key}`}
            aria-controls={`tour-${v.key}`}
            aria-selected={selected === i}
            tabIndex={selected === i ? 0 : -1}
            ref={(el) => {
              controls.current[i] = el;
            }}
            onClick={() => setSelected(i)}
            onKeyDown={(e) => {
              const next =
                e.key === "ArrowRight"
                  ? (i + 1) % 3
                  : e.key === "ArrowLeft"
                    ? (i + 2) % 3
                    : e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? 2
                        : null;
              if (next !== null) {
                e.preventDefault();
                setSelected(next);
                controls.current[next]?.focus();
              }
            }}
          >
            <span>0{i + 1}</span>
            {v.label}
          </button>
        ))}
      </div>
      {views.map((v, i) => (
        <section
          className={`tour-panel tour-${v.key}`}
          key={v.key}
          id={`tour-${v.key}`}
          role={enhanced ? "tabpanel" : undefined}
          aria-labelledby={enhanced ? `tab-${v.key}` : `title-${v.key}`}
          hidden={enhanced && selected !== i}
          tabIndex={enhanced ? 0 : undefined}
        >
          <div className="tour-copy">
            <p className="eyebrow">{v.label}</p>
            <h3 id={`title-${v.key}`}>{v.title}</h3>
            <p>{v.text}</p>
            {v.key === "search" ? (
              <form
                className="real-search"
                action="https://www.bouldernow.com/boulder-co/find"
                method="get"
              >
                <label htmlFor="public-search">
                  Try the real Boulder search
                </label>
                <div>
                  <input
                    id="public-search"
                    name="q"
                    placeholder="Coffee, yoga, live music…"
                    required
                    maxLength={120}
                  />
                  <button type="submit" aria-label="Search Boulder Now">
                    <Arrow />
                  </button>
                </div>
              </form>
            ) : null}
            <a className="text-link" href={v.href}>
              {v.action}
              <Arrow diagonal />
            </a>
          </div>
          <figure className="tour-capture">
            <a href={v.href} aria-label={v.action}>
              <Image
                src={`/showcase/${v.image}`}
                width={v.width}
                height={v.height}
                alt={v.alt}
                unoptimized
              />
            </a>
            <figcaption>
              Actual Boulder Now component · December 2026
            </figcaption>
          </figure>
        </section>
      ))}
    </div>
  );
}
