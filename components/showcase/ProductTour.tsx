import Image from "next/image";
import Arrow from "./Arrow";

/** All three product views are visible, including without JavaScript. */
export default function ProductTour() {
  return (
    <div className="product-spread">
      <article className="spread-guide" id="tour-guide">
        <div className="spread-label">
          <span>01 / The local guide</span>
          <span>Stories worth a visit</span>
        </div>
        <a
          className="spread-image"
          href="https://www.bouldernow.com/boulder-co/guide/a94c9847-98b2-470e-a00f-deb04f27c134"
          aria-label="Read the Coffee at Rosetta Hall guide"
        >
          <Image
            src="/showcase/guide.webp"
            width={710}
            height={732}
            alt="Coffee at Rosetta Hall: an actual editorial guide featuring local Chamber members"
            unoptimized
          />
        </a>
        <div className="spread-caption">
          <h3>
            Give people a reason
            <br />
            <em>to take the long way home.</em>
          </h3>
          <a
            className="text-link"
            href="https://www.bouldernow.com/boulder-co/guide/a94c9847-98b2-470e-a00f-deb04f27c134"
          >
            Read the guide <Arrow diagonal />
          </a>
        </div>
      </article>
      <div className="spread-side">
        <article className="spread-search" id="tour-search">
          <div className="spread-label">
            <span>02 / Smart search</span>
            <span>Relevant members first</span>
          </div>
          <div className="search-example">
            <a
              href="https://www.bouldernow.com/boulder-co/business/acf04a99-a7c6-47de-83f8-d5cabb1f79fd"
              aria-label="Explore the OZO Coffee business profile"
            >
              <Image
                src="/showcase/business.webp"
                width={710}
                height={722}
                alt="OZO Coffee East Pearl: a real business result with its Chamber membership"
                unoptimized
              />
            </a>
            <div>
              <h3>
                Find your
                <br />
                <em>kind of local.</em>
              </h3>
              <p>Businesses, events, offers and guides in one search.</p>
            </div>
          </div>
          <form
            className="real-search"
            action="https://www.bouldernow.com/boulder-co/find"
            method="get"
          >
            <label htmlFor="public-search">
              Try it in our example community
            </label>
            <div>
              <input
                id="public-search"
                name="q"
                placeholder="Coffee, yoga, live music…"
                required
                maxLength={120}
              />
              <button type="submit" aria-label="Search the example community">
                <Arrow />
              </button>
            </div>
          </form>
        </article>
        <article className="spread-events" id="tour-events">
          <div className="spread-label">
            <span>03 / What’s happening</span>
            <span>Make a plan</span>
          </div>
          <div className="calendar-example">
            <a
              href="https://www.bouldernow.com/boulder-co/events"
              aria-label="Explore the current community calendar"
            >
              <Image
                src="/showcase/event.webp"
                width={768}
                height={816}
                alt="A December 2026 calendar example: Holiday Magic Fayre at Niwot Hall"
                unoptimized
              />
            </a>
            <div>
              <h3>
                Something
                <br />
                <em>to look forward to.</em>
              </h3>
              <a
                className="text-link"
                href="https://www.bouldernow.com/boulder-co/events"
              >
                Explore events <Arrow diagonal />
              </a>
            </div>
          </div>
        </article>
      </div>
      <p className="spread-attribution">
        Actual product examples · December 2026. Links open the community guide.
      </p>
    </div>
  );
}
