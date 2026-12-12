import Arrow from "./Arrow";
import Icon, { type IconName } from "./Icon";
import Phone from "./Phone";

const b = "https://www.bouldernow.com/boulder-co";
const stops = [
  {
    id: "tour-map",
    icon: "map" as IconName,
    name: "The map",
    title: "Start with a place.",
    src: "/showcase/phone-map.webp",
    alt: "Actual Boulder Now map on a phone: clustered pins and a Chamber member spotlight",
    href: `${b}/map?category=drink`,
    cta: "Explore the map",
  },
  {
    id: "tour-search",
    icon: "search" as IconName,
    name: "Smart search",
    title: "Find your kind of local.",
    src: "/showcase/phone-find.webp",
    alt: "Actual Boulder Now search for coffee, with businesses, events and guides in the results",
    href: `${b}/find?q=coffee`,
    cta: "See the results",
  },
  {
    id: "tour-events",
    icon: "events" as IconName,
    name: "What’s happening",
    title: "Something to look forward to.",
    src: "/showcase/phone-events.webp",
    alt: "Actual Boulder Now calendar on December 11, 2026",
    href: `${b}/events`,
    cta: "Explore events",
  },
  {
    id: "tour-guide",
    icon: "guide" as IconName,
    name: "The local guide",
    title: "A reason to take the long way home.",
    src: "/showcase/phone-guide.webp",
    alt: "Coffee at Rosetta Hall: an actual Boulder Now editorial guide",
    href: `${b}/guide/a94c9847-98b2-470e-a00f-deb04f27c134`,
    cta: "Read the guide",
  },
  {
    id: "tour-business",
    icon: "profile" as IconName,
    name: "The business page",
    title: "A place of their own.",
    src: "/showcase/phone-business.webp",
    alt: "OZO Coffee East Pearl: an actual Boulder Now business page",
    href: `${b}/business/acf04a99-a7c6-47de-83f8-d5cabb1f79fd`,
    cta: "See a profile",
  },
];

/** Every product view is visible, including without JavaScript. */
export default function ProductTour() {
  return (
    <div className="tour">
      <ol className="tour-rail">
        {stops.map((s) => (
          <li key={s.id} id={s.id}>
            <Phone
              src={s.src}
              alt={s.alt}
              href={s.href}
              label={`${s.cta}: ${s.name}`}
            />
            <div className="tour-cap">
              <p className="tour-name">
                <Icon name={s.icon} badge />
                {s.name}
              </p>
              <h3>{s.title}</h3>
              <a className="text-link" href={s.href}>
                {s.cta} <Arrow diagonal />
              </a>
            </div>
          </li>
        ))}
      </ol>
      <div className="tour-foot">
        <form className="real-search" action={`${b}/find`} method="get">
          <label htmlFor="public-search">Try it in our example community</label>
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
        <p className="spread-attribution">
          Real Boulder Now screens, captured December 11, 2026.
        </p>
      </div>
    </div>
  );
}
