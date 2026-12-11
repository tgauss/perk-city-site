import Link from "next/link";
import Image from "next/image";
import Arrow from "@/components/showcase/Arrow";
import ContentFlow from "@/components/showcase/ContentFlow";
import ProductTour from "@/components/showcase/ProductTour";
import CommunityMap from "@/components/showcase/CommunityMap";
import InquiryForm from "@/components/showcase/InquiryForm";
const boulder = "https://www.bouldernow.com";
export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header wrap">
        <Link className="wordmark" href="/" aria-label="Perk City home">
          perk<span>.</span>
          <small>CITY</small>
        </Link>
        <nav aria-label="Main navigation">
          <a href="#how-it-works">The idea</a>
          <a href="#experience">The experience</a>
          <a className="nav-contact" href="#pilot-signup">
            Let’s talk <Arrow diagonal />
          </a>
        </nav>
      </header>
      <main id="main">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              The local discovery platform for your community
            </p>
            <h1 id="hero-title">
              Your city,
              <br />
              <em>live.</em>
            </h1>
            <p className="lede">
              A living local guide, under your own community’s brand. Perk City
              turns what businesses already share into places, stories and plans
              worth discovering.
            </p>
            <div className="actions">
              <a className="button" href="#community-map">
                Explore the experience <Arrow />
              </a>
              <a className="text-link" href="#how-it-works">
                See how content comes to life <Arrow />
              </a>
            </div>
          </div>
          <div className="hero-art">
            <figure className="hero-feature">
              <div className="feature-masthead">
                <span>
                  The <em>local edition</em>
                </span>
                <small>Your brand. Your community.</small>
              </div>
              <a
                href={`${boulder}/boulder-co`}
                aria-label="Explore the Boulder Now local guide"
              >
                <Image
                  src="/showcase/boulder-baked.webp"
                  alt="Freshly baked cookies at Boulder Baked, a Boulder Chamber member"
                  width={1600}
                  height={1280}
                  preload
                  sizes="(max-width: 760px) 100vw, 55vw"
                />
              </a>
              <figcaption>
                <span className="eyebrow">Good things happen locally</span>
                <p>
                  Your next
                  <br />
                  <em>favorite place.</em>
                </p>
                <small>Photography: Boulder Baked</small>
              </figcaption>
            </figure>
            <a
              className="hero-member"
              href={`${boulder}/boulder-co/business/acf04a99-a7c6-47de-83f8-d5cabb1f79fd`}
              aria-label="Explore OZO Coffee’s featured business profile"
            >
              <Image
                src="/showcase/business.webp"
                width={710}
                height={722}
                alt="Actual Boulder Now result: OZO Coffee East Pearl, recognized as a Chamber member"
                unoptimized
              />
              <span>
                A place of their own <Arrow diagonal />
              </span>
            </a>
          </div>
        </section>
        <section
          id="community-map"
          className="map-section wrap"
          aria-labelledby="map-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Your members, on the map</p>
              <h2 id="map-title">
                A whole community.
                <br />
                <em>Within reach.</em>
              </h2>
            </div>
            <p>
              From a neighborhood coffee shop to a trusted local expert. Give
              people a more useful way to find their next stop.
            </p>
          </div>
          <CommunityMap />
          <div className="edition-credit">
            <p>
              <strong>One community, in action.</strong> The examples here come
              from <a href={boulder}>Boulder Now</a>, presented by the Boulder
              Chamber. Your edition carries your own name, identity and
              businesses.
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
                <p className="eyebrow">
                  The work they’re already doing goes further
                </p>
                <h2 id="flow-title">
                  Already posted.
                  <br />
                  <em>Newly discovered.</em>
                </h2>
              </div>
              <p>
                Scheduled social collection and AI turn useful details into
                events, updates and offers connected to a real business.
              </p>
            </div>
            <ContentFlow />
            <div className="flow-footnote">
              <p>
                A real Boulder Philharmonic post and saved event from December
                2026, shown in a simplified layout.
              </p>
              <p>
                Owners stay in control. Generated offers require business
                confirmation before publication.
              </p>
            </div>
          </div>
        </section>
        <section
          id="experience"
          className="section wrap experience"
          aria-labelledby="experience-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">A directory with a reason to come back</p>
              <h2 id="experience-title">
                Less looking.
                <br />
                <em>More finding.</em>
              </h2>
            </div>
            <p>
              Stories that invite a visit. Search that connects the dots. A
              calendar that gets people out.
            </p>
          </div>
          <ProductTour />
        </section>
        <section className="member-story" aria-labelledby="member-title">
          <div className="member-photo">
            <Image
              src="/showcase/mindful-works.jpg"
              alt="The Mindful Works team holding colorful handmade products in Boulder"
              width={2000}
              height={1110}
              sizes="(max-width: 760px) 100vw, 60vw"
            />
            <span>Mindful Works · Boulder, Colorado</span>
          </div>
          <div className="member-copy">
            <p className="eyebrow">A place for the whole membership</p>
            <h2 id="member-title">
              The makers.
              <br />
              The experts.
              <br />
              <em>The everyday essentials.</em>
            </h2>
            <p>
              Consultants, nonprofits and neighborhood favorites all belong. A
              useful business profile doesn’t depend on a busy social feed.
            </p>
            <a className="text-link" href={`${boulder}/boulder-co/find`}>
              Meet the businesses <Arrow diagonal />
            </a>
          </div>
        </section>
        <section
          id="community-photos"
          className="section wrap photo-story"
          aria-labelledby="photos-title"
        >
          <div className="photo-copy">
            <p className="eyebrow">Community, seen through their eyes</p>
            <h2 id="photos-title">
              Let customers
              <br />
              <em>add to the story.</em>
            </h2>
            <p>
              Visitors share a photo. The business reviews it. Approved images
              become part of its own gallery.
            </p>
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
              src="/showcase/ozo-coffee.webp"
              alt="The light-filled interior of OZO Coffee in Boulder"
              width={1800}
              height={1199}
              sizes="(max-width: 760px) 100vw, 60vw"
            />
            <figcaption>
              <span>OZO Coffee · Business photography</span>
              <span>
                Share <Arrow /> Review <Arrow /> Gallery
              </span>
            </figcaption>
          </figure>
        </section>
        <section
          id="owners"
          className="owner-section section"
          aria-labelledby="owner-title"
        >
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
              <p className="eyebrow">
                Optional involvement. Meaningful control.
              </p>
              <h2 id="owner-title">
                Their business.
                <br />
                <em>Their space.</em>
              </h2>
              <p>
                No new daily posting routine. Owners can claim their profile,
                keep information current and manage their content when they want
                to.
              </p>
              <p className="owner-promise">
                No competing paid ads on a business’s own page.
              </p>
              <p className="small-copy">
                Community sponsorships have a place on the homepage and in
                editorial features.
              </p>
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
            <p className="eyebrow">A few practical details</p>
            <h2 id="faq-title">
              Built around
              <br />
              <em>your community.</em>
            </h2>
          </div>
          <div className="faq">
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
              <p className="eyebrow">
                For chambers, destinations and local communities
              </p>
              <h2 id="contact-title">
                Picture this
                <br />
                <em>in your community.</em>
              </h2>
              <p>
                Let’s walk through the platform and talk about your members,
                your place and what you’d like to make possible.
              </p>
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
      <footer className="wrap site-footer">
        <Link className="wordmark" href="/">
          perk<span>.</span>
          <small>CITY</small>
        </Link>
        <p>Your city, live.</p>
        <a href="mailto:taylor@perksocial.com">
          Get in touch <Arrow diagonal />
        </a>
      </footer>
    </>
  );
}
