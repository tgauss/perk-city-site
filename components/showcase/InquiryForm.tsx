"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import { track } from "@vercel/analytics";
import Arrow from "./Arrow";

const subscribe = () => () => {};
export default function InquiryForm() {
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const inFlight = useRef(false);
  return (
    <div className="inquiry">
      <noscript>
        <p>
          Please <a href="mailto:taylor@perksocial.com">email Taylor</a> to
          arrange a walkthrough. This form needs JavaScript.
        </p>
      </noscript>
      <h3>Let’s take a look together.</h3>
      <p className="small-copy">Tell us a little about your community.</p>
      {state === "sent" ? (
        <div className="form-success" role="status">
          <h4>Thank you for getting in touch.</h4>
          <p>
            Your request has reached our team. We’ll reply to the email you
            shared.
          </p>
        </div>
      ) : (
        <form
          method="post"
          action="/api/pilot-signup"
          onSubmit={async (e) => {
            e.preventDefault();
            if (inFlight.current) return;
            inFlight.current = true;
            setState("sending");
            setMessage("");
            const form = new FormData(e.currentTarget);
            const payload = Object.fromEntries(form.entries());
            try {
              const response = await fetch("/api/pilot-signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  ...payload,
                  isWaceMember: form.has("isWaceMember"),
                }),
              });
              const result = await response.json().catch(() => null);
              if (!response.ok || result?.success !== true)
                throw new Error(
                  result?.error ||
                    "We couldn’t send your request. Please try again or email Taylor directly.",
                );
              setState("sent");
              // Analytics failure must not turn a delivered inquiry into a failed submission.
              try {
                track("pilot_signup", {
                  organization_type: String(payload.organizationType),
                  is_wace_member: form.has("isWaceMember"),
                });
              } catch {}
            } catch (error) {
              setMessage(
                error instanceof Error
                  ? error.message
                  : "Please try again or email Taylor directly.",
              );
              setState("error");
            } finally {
              inFlight.current = false;
            }
          }}
        >
          <input
            className="honeypot"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <div className="form-row">
            <label>
              First name
              <input
                name="firstName"
                autoComplete="given-name"
                required
                maxLength={80}
              />
            </label>
            <label>
              Last name
              <input
                name="lastName"
                autoComplete="family-name"
                required
                maxLength={80}
              />
            </label>
          </div>
          <label>
            Work email
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
            />
          </label>
          <div className="form-row">
            <label>
              Organization
              <input
                name="organization"
                autoComplete="organization"
                required
                maxLength={160}
              />
            </label>
            <label>
              Organization type
              <select name="organizationType" required defaultValue="">
                <option value="" disabled>
                  Select one
                </option>
                <option value="chamber">Chamber of Commerce</option>
                <option value="dmo">DMO / CVB</option>
                <option value="mainstreet">Main Street program</option>
                <option value="eda">Economic development</option>
                <option value="municipality">Municipality</option>
                <option value="other">Other</option>
              </select>
            </label>
          </div>
          <div className="form-row">
            <label>
              City or community
              <input name="city" required maxLength={120} />
            </label>
            <label>
              State or region
              <input name="state" required maxLength={120} />
            </label>
          </div>
          <label>
            What would you like to explore? <span>(optional)</span>
            <textarea name="message" rows={3} maxLength={2000} />
          </label>
          <label className="checkbox-label">
            <input type="checkbox" name="isWaceMember" /> Our organization is a
            WACE member
          </label>
          {message ? (
            <p className="form-error" role="alert">
              {message} <a href="mailto:taylor@perksocial.com">Email Taylor</a>
            </p>
          ) : null}
          <button
            className="button"
            type="submit"
            disabled={!hydrated || state === "sending"}
          >
            {state === "sending"
              ? "Sending your request…"
              : "Request a walkthrough"}
            <Arrow />
          </button>
          <p className="form-note">
            We’ll use these details to respond to your inquiry.
          </p>
        </form>
      )}
    </div>
  );
}
