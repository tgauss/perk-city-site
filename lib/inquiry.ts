type DeliveryEnv = {
  POSTMARK_API_KEY?: string;
  NOTIFICATION_EMAIL?: string;
  FROM_EMAIL?: string;
};
type Dependencies = { env: DeliveryEnv; deliver: typeof fetch };
const orgTypes: Record<string, string> = {
  chamber: "Chamber of Commerce",
  dmo: "DMO / CVB",
  mainstreet: "Main Street program",
  eda: "Economic development",
  municipality: "Municipality",
  other: "Other",
};
const emailPattern = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;
const unavailable = () =>
  Response.json(
    {
      error:
        "We couldn’t send your request. Please email taylor@perksocial.com directly.",
    },
    { status: 503 },
  );

/** Success means Postmark accepted the inquiry. No PII logs, silent loss, or paid retries. */
export async function handleInquiry(
  request: Request,
  dependencies: Dependencies = {
    env: {
      POSTMARK_API_KEY: process.env.POSTMARK_API_KEY,
      FROM_EMAIL: process.env.FROM_EMAIL,
      NOTIFICATION_EMAIL: process.env.NOTIFICATION_EMAIL,
    },
    deliver: fetch,
  },
): Promise<Response> {
  if (!request.headers.get("content-type")?.includes("application/json"))
    return Response.json({ error: "Use application/json." }, { status: 415 });
  let data: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 16000)
      return Response.json(
        { error: "Your message is too long." },
        { status: 413 },
      );
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
      throw new Error("Invalid body");
    data = parsed as Record<string, unknown>;
  } catch {
    return Response.json(
      { error: "Please check your details and try again." },
      { status: 400 },
    );
  }
  if (typeof data.website === "string" && data.website.trim())
    return Response.json({ success: true });
  const limits: Record<string, number> = {
    firstName: 80,
    lastName: 80,
    email: 254,
    organization: 160,
    organizationType: 30,
    city: 120,
    state: 120,
  };
  const clean: Record<string, string> = {};
  for (const [name, max] of Object.entries(limits)) {
    const value = data[name];
    if (
      typeof value !== "string" ||
      !value.trim() ||
      value.trim().length > max ||
      /[\r\n]/.test(value)
    )
      return Response.json(
        { error: "Please check all required fields." },
        { status: 400 },
      );
    clean[name] = value.trim();
  }
  if (
    !emailPattern.test(clean.email) ||
    !Object.hasOwn(orgTypes, clean.organizationType)
  )
    return Response.json(
      { error: "Please check your email and organization type." },
      { status: 400 },
    );
  if (
    data.message !== undefined &&
    (typeof data.message !== "string" || data.message.length > 2000)
  )
    return Response.json(
      { error: "Please keep your message under 2,000 characters." },
      { status: 400 },
    );
  const { POSTMARK_API_KEY, FROM_EMAIL, NOTIFICATION_EMAIL } = dependencies.env;
  if (!POSTMARK_API_KEY || !FROM_EMAIL || !NOTIFICATION_EMAIL)
    return unavailable();
  try {
    // Plain text prevents user-provided markup from becoming active email HTML.
    const response = await dependencies.deliver(
      "https://api.postmarkapp.com/email",
      {
        method: "POST",
        signal: AbortSignal.timeout(12000),
        headers: {
          "Content-Type": "application/json",
          "X-Postmark-Server-Token": POSTMARK_API_KEY,
        },
        body: JSON.stringify({
          From: FROM_EMAIL,
          To: NOTIFICATION_EMAIL,
          ReplyTo: clean.email,
          Subject: `Perk City walkthrough: ${clean.organization}`,
          TextBody: [
            `New Perk City walkthrough request`,
            ``,
            `Name: ${clean.firstName} ${clean.lastName}`,
            `Email: ${clean.email}`,
            `Organization: ${clean.organization}`,
            `Type: ${orgTypes[clean.organizationType]}`,
            `Community: ${clean.city}, ${clean.state}`,
            `WACE member: ${data.isWaceMember === true ? "Yes" : "No"}`,
            ``,
            typeof data.message === "string" ? data.message.trim() : "",
            ``,
            `Submitted: ${new Date().toISOString()}`,
          ].join("\n"),
          MessageStream: "outbound",
        }),
      },
    );
    if (!response.ok) return unavailable();
    const result = await response.json();
    if (
      result.ErrorCode !== 0 ||
      typeof result.MessageID !== "string" ||
      !result.MessageID
    )
      return unavailable();
    return Response.json({ success: true });
  } catch {
    return unavailable();
  }
}
