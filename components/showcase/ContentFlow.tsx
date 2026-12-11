"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Arrow from "./Arrow";

const subscribe = () => () => {};
// A bounded visual explanation. This never invokes the real extraction pipeline.
// All facts remain readable in SSR, reduced motion, and paused states.
export default function ContentFlow() {
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(3);
  const [playing, setPlaying] = useState(false);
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
    const timer = window.setTimeout(() => {
      if (step >= 2) {
        setStep(3);
        setPlaying(false);
      } else setStep(step + 1);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [step, playing]);
  return (
    <div
      ref={root}
      id="pipeline"
      className="content-flow"
      data-step={step}
      data-playing={playing}
    >
      <div className="flow-toolbar">
        <span>From social post to local discovery</span>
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
          {playing
            ? "Pause animation"
            : step === 3
              ? "Replay animation"
              : "Continue animation"}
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
            <span>01</span> Collect
          </p>
          <Image
            src="/showcase/social-post.webp"
            width={800}
            height={800}
            alt="Boulder Philharmonic’s Winter Wind’erland social announcement"
            sizes="(max-width: 760px) 90vw, 30vw"
          />
          <figcaption>
            <strong>Boulder Philharmonic Orchestra</strong>
            <blockquote>
              “Join the Boulder Philharmonic Woodwind Quintet this Friday for
              Winter Wind’erland”
            </blockquote>
            <a
              href="https://www.instagram.com/p/DgteYKQBFZi/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Original Instagram post <Arrow diagonal />
            </a>
          </figcaption>
        </figure>
        <div className="flow-connector" aria-hidden="true">
          <span />
          <Arrow />
        </div>
        <div className="organized-facts flow-stage">
          <p className="stage-label">
            <span>02</span> Organize with AI
          </p>
          <h3>
            The useful
            <br />
            <em>details, found.</em>
          </h3>
          <dl>
            <div>
              <dt>Event</dt>
              <dd>Winter Wind’erland</dd>
            </div>
            <div>
              <dt>Date &amp; time</dt>
              <dd>
                December 11, 2026
                <br />
                2:30 PM MT
              </dd>
            </div>
            <div>
              <dt>Place</dt>
              <dd>
                Stewart Auditorium
                <br />
                Longmont Museum
              </dd>
            </div>
            <div>
              <dt>Business</dt>
              <dd>Boulder Philharmonic Orchestra</dd>
            </div>
          </dl>
        </div>
        <div className="flow-connector" aria-hidden="true">
          <span />
          <Arrow />
        </div>
        <div className="discovery-result flow-stage">
          <p className="stage-label">
            <span>03</span> Connect
          </p>
          <div className="event-example">
            <p className="eyebrow">Boulder Now / Event example</p>
            <div className="event-date">
              <strong>11</strong>
              <span>
                DECEMBER
                <br />
                2026
              </span>
            </div>
            <h3>
              Winter
              <br />
              <em>Wind’erland</em>
            </h3>
            <p>
              Woodwind quintet
              <br />
              Stewart Auditorium, Longmont
            </p>
          </div>
          <div className="flow-destinations">
            <a href="https://www.bouldernow.com/boulder-co/events">
              The calendar <Arrow diagonal />
            </a>
            <a href="https://www.bouldernow.com/boulder-co/find?q=Boulder+Philharmonic">
              Smart search <Arrow diagonal />
            </a>
            <a href="https://www.bouldernow.com/boulder-co/business/1e48e7dd-5e81-48d9-9199-2279b6329be0">
              The business profile <Arrow diagonal />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
