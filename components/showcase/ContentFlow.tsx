"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Arrow from "./Arrow";

const b = "https://www.bouldernow.com/boulder-co";
type Example = {
  key: string;
  business: string;
  businessId: string;
  image: string;
  imageAlt: string;
  /** Verbatim from the public post; marked parts are what the event was built from. */
  quote: [string, boolean?][];
  platform: "Instagram" | "Facebook";
  postUrl: string;
  /** An offer is drafted from the post and goes live once the owner confirms. */
  offer?: { amount: string; terms: string };
  event: string;
  day: string;
  month: string;
  when: [string, string];
  place: [string, string];
  kind: string;
  where: string;
};
// Real public posts and the events saved from them. See docs/CONTENT.md.
const examples: Example[] = [
  {
    key: "phil",
    business: "Boulder Philharmonic Orchestra",
    businessId: "1e48e7dd-5e81-48d9-9199-2279b6329be0",
    image: "/showcase/social-post.webp",
    imageAlt: "Boulder Philharmonic’s Winter Wind’erland social announcement",
    quote: [
      ["Join the "],
      ["Boulder Philharmonic", true],
      [" Woodwind Quintet "],
      ["this Friday", true],
      [" for "],
      ["Winter Wind’erland", true],
    ],
    platform: "Instagram",
    postUrl: "https://www.instagram.com/p/DgteYKQBFZi/",
    event: "Winter Wind’erland",
    day: "11",
    month: "DECEMBER",
    when: ["December 11, 2026", "2:30 PM MT"],
    place: ["Stewart Auditorium", "Longmont Museum"],
    kind: "Woodwind quintet",
    where: "Stewart Auditorium, Longmont",
  },
  {
    key: "highline",
    business: "Highline Aesthetics",
    businessId: "280e4e8f-7fde-46f7-967a-09a55194596a",
    image: "/showcase/post-highline.webp",
    imageAlt:
      "Highline Aesthetics’ holiday post: a team member holding up a gift card",
    quote: [
      ["Our "],
      ["Holiday Gift Card sale", true],
      [" runs "],
      ["through 12/31", true],
      [": … $500+: "],
      ["20% off", true],
    ],
    platform: "Instagram",
    postUrl: "https://www.instagram.com/p/Dg0jFmxCUth/",
    offer: {
      amount: "Up to 20% off",
      terms: "Code Holiday26 · Boulder location",
    },
    event: "Holiday Gift Card sale",
    day: "",
    month: "",
    when: ["Through December 31, 2026", "10% to 20% off by amount"],
    place: ["Online or at the front desk", "Boulder location only"],
    kind: "Gift cards",
    where: "Highline Aesthetics, Boulder",
  },
  {
    key: "junkyard",
    business: "Junkyard Social Club",
    businessId: "e4a3aa1e-2c4b-4682-89c1-0730703cd050",
    image: "/showcase/post-junkyard.webp",
    imageAlt: "Junkyard Social Club’s Holiday Art Market poster",
    quote: [
      ["Holiday Art Market", true],
      [" at the Junkyard. "],
      ["Sunday, December 13", true],
      [", "],
      ["noon to 5pm", true],
      ["."],
    ],
    platform: "Facebook",
    postUrl:
      "https://www.facebook.com/junkyardsocialclub/posts/pfbid02cLmmFukZidN7eJrTd5rc1XsbaFLwABReMPahWNJ4GMGfq8WQqcSp1PYJ6K1PwhPHl",
    event: "Holiday Art Market at the Junkyard",
    day: "13",
    month: "DECEMBER",
    when: ["December 13, 2026", "12:00 PM MT"],
    place: ["Junkyard Social Club", "2525 Frontier Ave, Boulder"],
    kind: "Art market",
    where: "Junkyard Social Club, Boulder",
  },
  {
    key: "shreddys",
    business: "Shreddy’s Tacos",
    businessId: "3e0260a1-8425-41d8-9dcf-0ebbb601d911",
    image: "/showcase/post-shreddys.webp",
    imageAlt: "Shreddy’s Cowgirl Karaoke poster",
    quote: [
      ["Wednesday nights are going country at Shreddy’s! … "],
      ["Cowgirl Karaoke", true],
      [" "],
      ["every Wednesday", true],
      [" "],
      ["7pm", true],
      [" - close"],
    ],
    platform: "Instagram",
    postUrl: "https://www.instagram.com/p/DgYdJg5v8Gy/",
    event: "Cowgirl Karaoke",
    day: "16",
    month: "DECEMBER",
    when: ["Wednesday, December 16, 2026", "7:00 PM MT"],
    place: ["Shreddy’s Tacos", "2690 Baseline Rd, Boulder"],
    kind: "Karaoke night",
    where: "Shreddy’s Tacos, Boulder",
  },
];
const STEP_MS = 2000;
const HOLD_MS = 3400;

const subscribe = () => () => {};
// A bounded visual explanation. This never invokes the real extraction pipeline.
// The first example is fully readable in SSR; reduced motion and pause show full results.
export default function ContentFlow() {
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const root = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(3);
  const [playing, setPlaying] = useState(false);
  const ex = examples[index];
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!motion.matches) {
            setStep(0);
            setPlaying(true);
          }
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    if (root.current) observer.observe(root.current);
    const stop = () => {
      if (motion.matches) {
        setPlaying(false);
        setStep(3);
      }
    };
    motion.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stop);
    };
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(
      () => {
        if (step >= 3) {
          setIndex((index + 1) % examples.length);
          setStep(0);
        } else setStep(step + 1);
      },
      step >= 3 ? HOLD_MS : STEP_MS,
    );
    return () => window.clearTimeout(timer);
  }, [step, playing, index]);
  return (
    <div
      ref={root}
      id="pipeline"
      className="content-flow"
      data-step={step}
      data-playing={playing}
      data-example={index}
    >
      <div className="flow-toolbar">
        <div className="flow-tabs" role="group" aria-label="Choose a real post">
          {examples.map((e, i) => (
            <button
              key={e.key}
              type="button"
              disabled={!hydrated}
              aria-pressed={i === index}
              onClick={() => {
                setIndex(i);
                setStep(3);
                setPlaying(false);
              }}
            >
              {e.business}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="flow-control"
          disabled={!hydrated}
          onClick={() => {
            if (playing) setPlaying(false);
            else {
              if (step === 3) setStep(0);
              setPlaying(true);
            }
          }}
        >
          {playing ? "Pause animation" : "Play animation"}
          <svg
            viewBox="0 0 20 20"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
          >
            <path
              d={playing ? "M7 4v12M13 4v12" : "m6 4 9 6-9 6Z"}
              strokeWidth="1.5"
            />
          </svg>
        </button>
      </div>
      <div className="flow-grid">
        <figure className="source-post flow-stage">
          <p className="stage-label">
            <span className="pin" aria-hidden="true">
              1
            </span>{" "}
            Collect
          </p>
          <Image
            key={ex.key}
            src={ex.image}
            width={800}
            height={800}
            alt={ex.imageAlt}
            sizes="(max-width: 760px) 90vw, 30vw"
          />
          <figcaption>
            <strong>{ex.business}</strong>
            <blockquote>
              “
              {ex.quote.map(([text, marked], i) =>
                marked ? <mark key={i}>{text}</mark> : text,
              )}
              ”
            </blockquote>
            <a href={ex.postUrl} target="_blank" rel="noopener noreferrer">
              Original {ex.platform} post <Arrow diagonal />
            </a>
          </figcaption>
        </figure>
        <div className="flow-connector" aria-hidden="true">
          <span />
          <Arrow />
        </div>
        <div className="organized-facts flow-stage">
          <p className="stage-label">
            <span className="pin" aria-hidden="true">
              2
            </span>{" "}
            Organize with AI
          </p>
          <h3>The useful details, found.</h3>
          <dl>
            <div>
              <dt>{ex.offer ? "Deal" : "Event"}</dt>
              <dd>{ex.event}</dd>
            </div>
            <div>
              <dt>{ex.offer ? "Valid" : "Date & time"}</dt>
              <dd>
                {ex.when[0]}
                <br />
                {ex.when[1]}
              </dd>
            </div>
            <div>
              <dt>{ex.offer ? "How" : "Place"}</dt>
              <dd>
                {ex.place[0]}
                <br />
                {ex.place[1]}
              </dd>
            </div>
            <div>
              <dt>Business</dt>
              <dd>{ex.business}</dd>
            </div>
          </dl>
        </div>
        <div className="flow-connector" aria-hidden="true">
          <span />
          <Arrow />
        </div>
        <div className="discovery-result flow-stage">
          <p className="stage-label">
            <span className="pin" aria-hidden="true">
              3
            </span>{" "}
            Connect
          </p>
          {ex.offer ? (
            <div className="event-example deal-example">
              <p className="eyebrow">From a post to a deal</p>
              <p className="deal-amount">{ex.offer.amount}</p>
              <h3>{ex.event}</h3>
              <p>
                {ex.when[0]}
                <br />
                {ex.offer.terms}
              </p>
              <p className="deal-note">Goes live once the owner confirms.</p>
            </div>
          ) : (
            <div className="event-example">
              <p className="eyebrow">From a post to an event</p>
              <div className="event-date">
                <strong>{ex.day}</strong>
                <span>
                  {ex.month}
                  <br />
                  2026
                </span>
              </div>
              <h3>{ex.event}</h3>
              <p>
                {ex.kind}
                <br />
                {ex.where}
              </p>
            </div>
          )}
          <div className="flow-destinations">
            <a href={`${b}/${ex.offer ? "deals" : "events"}`}>
              {ex.offer ? "Deals" : "The calendar"} <Arrow diagonal />
            </a>
            <a
              href={`${b}/find?q=${encodeURIComponent(ex.business.replace("’", "'"))}`}
            >
              Smart search <Arrow diagonal />
            </a>
            <a href={`${b}/business/${ex.businessId}`}>
              The business profile <Arrow diagonal />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
