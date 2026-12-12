import Link from "next/link";
import Image from "next/image";
import Arrow from "@/components/showcase/Arrow";
import Icon, { type IconName } from "@/components/showcase/Icon";
import ContentFlow from "@/components/showcase/ContentFlow";
import ProductTour from "@/components/showcase/ProductTour";
import CommunityMap from "@/components/showcase/CommunityMap";
import LiveMap from "@/components/showcase/LiveMap";
import InquiryForm from "@/components/showcase/InquiryForm";
const boulder = "https://www.bouldernow.com";
const inside: { icon: IconName; label: string; href: string }[] = [
  { icon: "map", label: "Map", href: "#tour-map" },
  { icon: "search", label: "Search", href: "#tour-search" },
  { icon: "events", label: "Events", href: "#tour-events" },
  { icon: "offer", label: "Deals", href: "#how-it-works" },
  { icon: "guide", label: "Guides", href: "#tour-guide" },
  { icon: "profile", label: "Profiles", href: "#tour-business" },
  { icon: "photo", label: "Photos", href: "#community-photos" },
];
export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap">
          <Link className="wordmark" href="/" aria-label="Perk City home">
            <Image
              src="/perk-logo-gold.svg"
              alt=""
              width={118}
              height={30}
              unoptimized
            />
            <span>City</span>
          </Link>
          <nav aria-label="Main navigation">
            <a href="#how-it-works">The idea</a>
            <a href="#experience">The experience</a>
            <a className="nav-contact" href="#pilot-signup">
              Let’s talk <Arrow diagonal />
            </a>
          </nav>
        </div>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <h1 id="hero-title">
                Your city,
                <br />
                <em>live.</em>
              </h1>
              <p className="lede">
                A local guide that fills itself with events and deals. No extra
                work for your chamber, your city or your businesses.
              </p>
              <div className="actions">
                <a className="button" href="#community-map">
                  See it live <Arrow />
                </a>
                <a className="text-link" href="#how-it-works">
                  How it works <Arrow />
                </a>
              </div>
            </div>
          </div>
          <Image
            className="hero-photo hero-photo-wide"
            src="/showcase/hero-main-street.webp"
            alt="A shop owner, a shopper and a chamber representative on a main street at dusk"
            width={2400}
            height={1433}
            sizes="(max-width: 900px) 1px, 70vw"
            preload
          />
          <Image
            className="hero-photo hero-photo-tall"
            src="/showcase/hero-main-street-mobile.webp"
            alt=""
            width={1400}
            height={1400}
            sizes="(max-width: 900px) 100vw, 1px"
          />
          <p className="hero-note">Illustrative image.</p>
        </section>
        <nav className="inside" aria-label="What’s inside">
          <ul className="wrap">
            {inside.map((x) => (
              <li key={x.label}>
                <a href={x.href}>
                  <Icon name={x.icon} badge />
                  {x.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <section
          id="community-map"
          className="map-section wrap"
          aria-labelledby="map-title"
        >
          <div className="section-heading">
            <div>
              <h2 id="map-title">
                A whole community.
                <br />
                <em>Within reach.</em>
              </h2>
            </div>
            <p>Every member, easy to find.</p>
          </div>
          <CommunityMap />
          <div className="edition-credit">
            <p>
              Examples from <a href={boulder}>Boulder Now</a>, presented by the
              Boulder Chamber.
            </p>
            <Image
              src="/showcase/boulder-chamber-logo.png"
              alt="Boulder Chamber"
              width={183}
              height={62}
              unoptimized
            />
          </div>
        </section>
        <section
          id="how-it-works"
          className="flow-section section"
          aria-labelledby="flow-title"
        >
          <div className="wrap">
            <div className="section-heading">
              <div>
                <h2 id="flow-title">
                  Already posted.
                  <br />
                  <em>Newly discovered.</em>
                </h2>
              </div>
              <p>
                Businesses post as usual. Events and deals appear on their own.
              </p>
            </div>
            <ContentFlow />
            <div className="flow-footnote">
              <p>
                Real December 2026 posts from four local businesses, simplified.
                Offers go live only after the owner confirms.
              </p>
            </div>
          </div>
        </section>
        <section className="always-on section" aria-labelledby="always-title">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <h2 id="always-title">
                  Set it once.
                  <br />
                  <em>It runs itself.</em>
                </h2>
              </div>
              <p>What’s happening across your city, featured automatically.</p>
            </div>
            <ul className="auto-points">
              <li>
                <Icon name="claim" badge />
                No extra posting for businesses
              </li>
              <li>
                <Icon name="claim" badge />
                No uploading for your team
              </li>
              <li>
                <Icon name="claim" badge />
                No campaign needed
              </li>
            </ul>
            <LiveMap />
            <p className="year-note">
              A real map and real places in Vancouver, Washington. The visitor
              activity is simulated.
            </p>
          </div>
        </section>
        <section
          id="experience"
          className="section wrap experience"
          aria-labelledby="experience-title"
        >
          <div className="section-heading">
            <div>
              <h2 id="experience-title">
                Less looking.
                <br />
                <em>More finding.</em>
              </h2>
            </div>
            <p>Places, events and deals in one place. All real screens.</p>
          </div>
          <ProductTour />
        </section>
        <section
          id="community-photos"
          className="section wrap photo-story"
          aria-labelledby="photos-title"
        >
          <div className="photo-copy">
            <h2 id="photos-title">
              Why locals
              <br />
              <em>love it.</em>
            </h2>
            <ul className="points">
              <li>
                <Icon name="events" badge />
                What’s on, all in one place
              </li>
              <li>
                <Icon name="offer" badge />
                Deals from places they like
              </li>
              <li>
                <Icon name="photo" badge />
                Their photos join the story
              </li>
            </ul>
            <div className="qrati-credit">
              <span>Photo uploads powered by</span>
              <Image
                src="/showcase/qrati-logo.svg"
                alt="Qrati"
                width={88}
                height={35}
                unoptimized
              />
            </div>
            <a
              className="text-link"
              href={`${boulder}/boulder-co/business/acf04a99-a7c6-47de-83f8-d5cabb1f79fd#community-photos`}
            >
              See the gallery experience <Arrow diagonal />
            </a>
          </div>
          <figure className="photo-figure">
            <Image
              src="/showcase/scene-locals.webp"
              alt="Two friends laughing over a phone as they walk down a main street at dusk"
              width={2048}
              height={1360}
              sizes="(max-width: 760px) 100vw, 60vw"
            />
            <figcaption>
              <span>Illustrative image.</span>
              <span className="steps">
                <Icon name="share" /> Share <Icon name="review" /> Review{" "}
                <Icon name="gallery" /> Gallery
              </span>
            </figcaption>
          </figure>
        </section>
        <section className="member-story" aria-labelledby="member-title">
          <div className="member-photo">
            <Image
              src="/showcase/scene-chamber.webp"
              alt="A chamber staff member chatting with a bookshop owner in the shop doorway at dusk"
              width={2048}
              height={1360}
              sizes="(max-width: 760px) 100vw, 60vw"
            />
            <span>Illustrative image.</span>
          </div>
          <div className="member-copy">
            <h2 id="member-title">
              Why chambers
              <br />
              <em>love it.</em>
            </h2>
            <ul className="points">
              <li>
                <Icon name="claim" badge />
                It runs itself after launch
              </li>
              <li>
                <Icon name="profile" badge />
                Every member gets a profile
              </li>
              <li>
                <Icon name="search" badge />
                Relevant members get priority
              </li>
            </ul>
            <a className="text-link" href={`${boulder}/boulder-co/find`}>
              Meet the businesses <Arrow diagonal />
            </a>
          </div>
        </section>
        <section
          id="owners"
          className="owner-section section"
          aria-labelledby="owner-title"
        >
          <figure className="wrap owner-photo">
            <Image
              src="/showcase/scene-owner.webp"
              alt="A bakery owner handing a paper bag across the counter to a regular, with the main street lit up behind"
              width={2048}
              height={1360}
              sizes="(max-width: 760px) 100vw, 1320px"
            />
            <figcaption>Illustrative image.</figcaption>
          </figure>
          <div className="wrap owner-inner">
            <figure className="owner-demo" id="demo-video">
              <div className="preview-label">
                <span>Inside the owner portal</span>
                <span>8-second walkthrough</span>
              </div>
              <video
                controls
                playsInline
                preload="none"
                poster="/showcase/owner-hours.jpg"
                aria-label="Demonstration of an owner updating business hours"
              >
                <source src="/showcase/owner-hours.webm" type="video/webm" />
                <source src="/showcase/owner-hours.mp4" type="video/mp4" />
                <track
                  kind="captions"
                  src="/showcase/owner-hours.vtt"
                  srcLang="en"
                  label="English"
                  default
                />
                Your browser does not support video.{" "}
                <a href={`${boulder}/members/help`}>Read the owner guide.</a>
              </video>
              <figcaption>
                Fictional demonstration account. Update hours, then save.
              </figcaption>
            </figure>
            <div>
              <h2 id="owner-title">
                Why owners
                <br />
                <em>love it.</em>
              </h2>
              <ul className="points">
                <li>
                  <Icon name="share" badge />
                  Nothing new to post
                </li>
                <li>
                  <Icon name="edit" badge />
                  Claim it and update anytime
                </li>
                <li>
                  <Icon name="shield" badge />
                  No competing ads on their page
                </li>
              </ul>
              <a className="text-link" href={`${boulder}/members`}>
                See the member experience <Arrow diagonal />
              </a>
            </div>
          </div>
        </section>
        <section
          className="faq-section section wrap"
          aria-labelledby="faq-title"
        >
          <div>
            <h2 id="faq-title">
              Built around
              <br />
              <em>your community.</em>
            </h2>
          </div>
          <div className="faq">
            <details>
              <summary>
                Do we need to run a campaign?<span aria-hidden="true">+</span>
              </summary>
              <p>
                No. Many local sites only come alive during a passport or a
                crawl. This one is useful every day on its own. Add a campaign
                when you want to level it up, and it has an audience waiting.
              </p>
            </details>
            <details>
              <summary>
                Is this only for chambers?<span aria-hidden="true">+</span>
              </summary>
              <p>
                Chambers, destination organizations and Main Street programs can
                shape an edition around their own community, identity and
                participating businesses.
              </p>
            </details>
            <details>
              <summary>
                Do businesses have to post again?
                <span aria-hidden="true">+</span>
              </summary>
              <p>
                No. We collect available public social content on a schedule.
                Owners can correct or hide generated content, and confirm offers
                before they go live.
              </p>
            </details>
            <details>
              <summary>
                How do members stand out?<span aria-hidden="true">+</span>
              </summary>
              <p>
                Relevant member results receive priority and featured treatment.
                Editorial guides and spotlights give people more ways to
                discover them.
              </p>
            </details>
            <details>
              <summary>
                What does launching involve?<span aria-hidden="true">+</span>
              </summary>
              <p>
                We work together on your roster, local identity, content
                priorities and member support. A walkthrough is the place to
                define your scope and pricing.
              </p>
            </details>
          </div>
        </section>
        <section
          id="pilot-signup"
          className="contact-section section"
          aria-labelledby="contact-title"
        >
          <div className="wrap contact-inner">
            <div>
              <h2 id="contact-title">
                Picture this
                <br />
                <em>in your community.</em>
              </h2>
              <p>A short walkthrough, built around your members.</p>
              <a className="contact-email" href="mailto:taylor@perksocial.com">
                taylor@perksocial.com <Arrow diagonal />
              </a>
              <p className="small-copy">
                Looking for help with an existing edition?{" "}
                <a href="mailto:bouldernow@perksocial.com">
                  Contact member support.
                </a>
              </p>
            </div>
            <InquiryForm />
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <Link className="wordmark" href="/" aria-label="Perk City home">
            <Image
              src="/perk-logo-gold.svg"
              alt=""
              width={102}
              height={26}
              unoptimized
            />
            <span>City</span>
          </Link>
          <p>Your city, live.</p>
          <a href="mailto:taylor@perksocial.com">
            Get in touch <Arrow diagonal />
          </a>
        </div>
      </footer>
    </>
  );
}
