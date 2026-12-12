"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Map as MapboxMap, Marker } from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import Icon, { type IconName } from "./Icon";

// A real map of Vancouver, WA and real listings there; the visitor activity is
// simulated and the sequence is fixed. The map loads only once the section is
// on screen, and never without a public token. See docs/CONTENT.md.
const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
const places: { name: string; at: [number, number] }[] = [
  { name: "Vancouver Waterfront", at: [-122.6809555, 45.6237969] },
  { name: "Compass Coffee", at: [-122.6725222, 45.6278463] },
  { name: "Kiggins Theatre", at: [-122.6713741, 45.6291897] },
  { name: "Vancouver Farmers Market", at: [-122.676252, 45.6266831] },
  { name: "Little Conejo", at: [-122.672496, 45.6258225] },
  { name: "Dulin’s Village Cafe", at: [-122.671289, 45.636655] },
  { name: "Loowit Brewing", at: [-122.6736428, 45.6252136] },
  {
    name: "Fort Vancouver National Historic Site",
    at: [-122.66321, 45.6224737],
  },
  { name: "Bleu Door Bakery", at: [-122.671226, 45.63904] },
  { name: "Kafiex Roasters Coffee Lab", at: [-122.6762403, 45.6271099] },
];
type Activity = {
  who: string;
  did: string;
  place: number;
  kind: string;
  icon: IconName;
};
const activity: Activity[] = [
  {
    who: "Maya R.",
    did: "added it to a day plan",
    place: 0,
    kind: "Plan",
    icon: "map",
  },
  {
    who: "Jordan P.",
    did: "shared a photo",
    place: 1,
    kind: "Photo",
    icon: "photo",
  },
  {
    who: "Sam K.",
    did: "saved an event",
    place: 2,
    kind: "Event",
    icon: "events",
  },
  {
    who: "Priya S.",
    did: "got directions",
    place: 3,
    kind: "Map",
    icon: "map",
  },
  {
    who: "Alex O.",
    did: "found it in search",
    place: 4,
    kind: "Search",
    icon: "search",
  },
  {
    who: "Dana W.",
    did: "opened the profile",
    place: 5,
    kind: "Profile",
    icon: "profile",
  },
  {
    who: "Chris L.",
    did: "saved an event",
    place: 6,
    kind: "Event",
    icon: "events",
  },
  {
    who: "Rowan T.",
    did: "read a local guide",
    place: 7,
    kind: "Guide",
    icon: "guide",
  },
  {
    who: "Emery J.",
    did: "saved a deal",
    place: 8,
    kind: "Deal",
    icon: "offer",
  },
  { who: "Noor A.", did: "got directions", place: 9, kind: "Map", icon: "map" },
];
const ages = ["just now", "12s ago", "40s ago", "1m ago", "2m ago"];
const TICK_MS = 5600;
const FLY_MS = 3600;
const home = { center: [-122.673, 45.629] as [number, number], zoom: 13.8 };

const subscribe = () => () => {};

export default function LiveMap() {
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const map = useRef<MapboxMap | null>(null);
  const pin = useRef<Marker | null>(null);
  const [tick, setTick] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [wanted, setWanted] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(!token);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && !started) {
          started = true;
          setWanted(true);
          if (!motion.matches) setPlaying(true);
        }
      },
      { threshold: 0.3 },
    );
    if (root.current) observer.observe(root.current);
    const stop = () => {
      if (motion.matches) setPlaying(false);
    };
    motion.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stop);
    };
  }, []);

  // Load the map once, the first time it is wanted.
  useEffect(() => {
    if (!wanted || !token || map.current || !canvas.current) return;
    let cancelled = false;
    import("mapbox-gl")
      .then(({ default: mapboxgl }) => {
        if (cancelled || !canvas.current) return;
        const m = new mapboxgl.Map({
          accessToken: token,
          container: canvas.current,
          style: "mapbox://styles/mapbox/standard",
          config: {
            basemap: {
              lightPreset: "night",
              showPointOfInterestLabels: false,
              showTransitLabels: false,
            },
          },
          ...home,
          pitch: 55,
          bearing: -18,
          interactive: false,
        });
        map.current = m;
        m.on("error", () => {
          if (!m.loaded()) setFailed(true);
        });
        m.on("load", () => {
          for (const p of places) {
            const dot = document.createElement("span");
            dot.className = "live-dot";
            new mapboxgl.Marker({ element: dot }).setLngLat(p.at).addTo(m);
          }
          const el = document.createElement("span");
          el.className = "live-pin";
          el.innerHTML = "<i></i><i></i><b></b>";
          pin.current = new mapboxgl.Marker({ element: el, anchor: "bottom" })
            .setLngLat(places[0].at)
            .addTo(m);
          setReady(true);
        });
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [wanted]);
  useEffect(
    () => () => {
      map.current?.remove();
      map.current = null;
    },
    [],
  );

  const n = activity.length;
  const feed = ages.map((age, i) => ({
    ...activity[(((tick - i) % n) + n) % n],
    age,
    id: tick - i,
  }));
  const here = places[feed[0].place];

  // Fly to wherever the newest activity is.
  useEffect(() => {
    const m = map.current;
    if (!ready || !m || !playing) return;
    const wide = (canvas.current?.clientWidth ?? 0) > 900;
    m.flyTo({
      center: here.at,
      zoom: 16.4,
      pitch: 62,
      bearing: ((tick * 47) % 120) - 60,
      padding: { top: 0, bottom: 0, left: 0, right: wide ? 380 : 0 },
      duration: FLY_MS,
    });
    const el = pin.current?.getElement();
    if (pin.current && el) {
      pin.current.setLngLat(here.at);
      el.querySelector("b")!.textContent = here.name;
      el.classList.remove("is-live");
      void el.offsetWidth;
      el.classList.add("is-live");
    }
  }, [tick, ready, playing, here]);

  // Pausing stops the camera and the pin rings straight away.
  useEffect(() => {
    if (playing) return;
    map.current?.stop();
    pin.current?.getElement().classList.remove("is-live");
  }, [playing]);

  useEffect(() => {
    if (!playing || !inView || (!ready && !failed)) return;
    const timer = window.setTimeout(() => setTick(tick + 1), TICK_MS);
    return () => window.clearTimeout(timer);
  }, [tick, playing, inView, ready, failed]);

  return (
    <div
      ref={root}
      className="live-map"
      data-playing={playing}
      data-ready={ready}
      data-tick={tick}
    >
      <div className="live-stage">
        <div ref={canvas} className="live-canvas" />
        {failed ? (
          <p className="live-fallback">The map could not load here.</p>
        ) : null}
        <p className="live-where">
          <strong>Vancouver, Washington</strong>
          <span>Simulated activity</span>
        </p>
        <button
          type="button"
          className="live-control"
          disabled={!hydrated}
          onClick={() => {
            setWanted(true);
            setPlaying(!playing);
          }}
        >
          {playing ? "Pause city tour" : "Play city tour"}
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
        <ol className="live-feed" aria-label="Simulated activity feed">
          {feed.map((a, i) => (
            <li key={a.id} className={i === 0 ? "is-new" : undefined}>
              <Icon name={a.icon} badge />
              <div>
                <p className="live-kind">
                  {a.kind} <span>{a.age}</span>
                </p>
                <p className="live-line">
                  <strong>{a.who}</strong> {a.did}
                </p>
                <p className="live-place">{places[a.place].name}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
