"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Arrow from "./Arrow";

const mapUrl = "https://www.bouldernow.com/boulder-co/map?category=drink";
const subscribe = () => () => {};

/** The real consumer app, loaded only on request. No copied roster or map credentials. */
export default function CommunityMap() {
  const enhanced = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [active, setActive] = useState(false);
  const [documentLoaded, setDocumentLoaded] = useState(false);
  const [slow, setSlow] = useState(false);
  const launch = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!active) return;
    close.current?.focus({ preventScroll: true });
    const timeout = setTimeout(() => setSlow(true), 12000);
    return () => clearTimeout(timeout);
  }, [active]);

  function closeMap() {
    setActive(false);
    setDocumentLoaded(false);
    setSlow(false);
    requestAnimationFrame(() => launch.current?.focus({ preventScroll: true }));
  }

  return (
    <div className="community-map" data-active={active}>
      <div className="map-toolbar">
        <span>Explore a community</span>
        {active ? (
          <button ref={close} type="button" onClick={closeMap}>
            Close interactive map <span aria-hidden="true">×</span>
          </button>
        ) : (
          <a href={mapUrl} target="_blank" rel="noopener noreferrer">
            Open full map <Arrow diagonal />
          </a>
        )}
      </div>
      <div className="map-stage">
        {active ? (
          <>
            {!documentLoaded && (
              <p className="map-loading" role="status">
                Opening the community map…
              </p>
            )}
            <iframe
              title="Interactive community map: Boulder, Colorado"
              src={mapUrl}
              allow="geolocation 'none'; camera 'none'; microphone 'none'"
              sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => setDocumentLoaded(true)}
            />
          </>
        ) : (
          <>
            <Image
              src="/showcase/community-map.webp"
              alt="A real community map with coffee shops, breweries and local businesses, with Chamber members highlighted"
              width={1320}
              height={640}
              sizes="(max-width: 760px) 100vw, 1320px"
              className="map-poster"
              unoptimized
            />
            <div className="map-invitation">
              <p>
                Start with a place.
                <br />
                <em>See what’s around it.</em>
              </p>
              <button
                className="button"
                type="button"
                ref={launch}
                disabled={!enhanced}
                onClick={() => setActive(true)}
              >
                Try the interactive map <Arrow />
              </button>
              <span>Search, filter and explore real businesses.</span>
              <noscript>
                <a href={mapUrl}>Explore the map on its own page.</a>
              </noscript>
            </div>
          </>
        )}
      </div>
      <div className="map-caption">
        <p>
          {active
            ? "Choose a category, zoom in or select a business."
            : "Actual map capture · December 2026. Activate to explore current listings."}
        </p>
        {active && (
          <a href={mapUrl} target="_blank" rel="noopener noreferrer">
            {slow ? "Need more room? Open full map" : "Open in a new tab"}{" "}
            <Arrow diagonal />
          </a>
        )}
      </div>
    </div>
  );
}
