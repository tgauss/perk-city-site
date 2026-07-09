import { NextRequest, NextResponse } from "next/server";

type PilotSignupData = {
  firstName: string;
  lastName: string;
  email: string;
  organization: string;
  organizationType: string;
  city: string;
  state: string;
  message: string;
  isWaceMember: boolean;
  // Honeypot: a hidden field real users never fill. Bots that auto-fill every
  // input will populate it; we silently drop those submissions.
  website?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const data: PilotSignupData = await request.json();

    // Honeypot tripped → pretend success, do nothing (don't tip off the bot).
    if (data.website && data.website.trim() !== "") {
      return NextResponse.json(
        { success: true, message: "Thank you for your interest! We'll be in touch soon." },
        { status: 200 }
      );
    }

    // Validate required fields
    if (!data.firstName || !data.lastName || !data.email || !data.organization || !data.organizationType || !data.city || !data.state) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(data.email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    const fullName = `${data.firstName} ${data.lastName}`;

    // Format the organization type for display
    const orgTypeLabels: Record<string, string> = {
      chamber: "Chamber of Commerce",
      dmo: "DMO / CVB",
      mainstreet: "Main Street Program",
      eda: "Economic Development",
      municipality: "Municipality",
      other: "Other",
    };

    const formattedOrgType = orgTypeLabels[data.organizationType] || data.organizationType;
    const timestamp = new Date().toISOString();

    // Leads are delivered by Postmark email (below). The previous hardcoded
    // webhook.site sink was removed — it shipped applicant PII (name, email,
    // org, location) to a public request-inspection tool. If durable/queryable
    // lead storage is wanted, add a Supabase insert here (decision D8) with the
    // site's own service credentials — deferred to avoid a new secret.

    // Send email notification using Postmark
    const POSTMARK_API_KEY = process.env.POSTMARK_API_KEY;
    const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL || "hello@perkcity.com";
    const FROM_EMAIL = process.env.FROM_EMAIL || "notifications@perkcity.com";

    if (POSTMARK_API_KEY) {
      try {
        const emailResponse = await fetch("https://api.postmarkapp.com/email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Postmark-Server-Token": POSTMARK_API_KEY,
          },
          body: JSON.stringify({
            From: FROM_EMAIL,
            To: NOTIFICATION_EMAIL,
            Subject: `🚀 New Pilot Program Request: ${data.organization}${data.isWaceMember ? " (WACE Member)" : ""}`,
            HtmlBody: `
              <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: linear-gradient(135deg, #1e293b 0%, #334155 100%); padding: 32px; border-radius: 16px 16px 0 0;">
                  <h1 style="color: white; margin: 0; font-size: 24px;">New Pilot Program Request</h1>
                  ${data.isWaceMember ? '<p style="margin: 12px 0 0 0;"><span style="background: #f97316; color: white; padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 600;">WACE MEMBER</span></p>' : ""}
                </div>

                <div style="background: #f8fafc; padding: 32px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 16px 16px;">
                  <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 14px; width: 120px;">Name</td>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b; font-weight: 600;">${fullName}</td>
                    </tr>
                    <tr>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 14px;">Email</td>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b; font-weight: 600;">
                        <a href="mailto:${data.email}" style="color: #f97316;">${data.email}</a>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 14px;">Organization</td>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b; font-weight: 600;">${data.organization}</td>
                    </tr>
                    <tr>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 14px;">Type</td>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b; font-weight: 600;">${formattedOrgType}</td>
                    </tr>
                    <tr>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 14px;">Location</td>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b; font-weight: 600;">${data.city}, ${data.state}</td>
                    </tr>
                    <tr>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 14px;">WACE Member</td>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b; font-weight: 600;">
                        ${data.isWaceMember ? "✅ Yes" : "No"}
                      </td>
                    </tr>
                    ${data.message ? `
                    <tr>
                      <td style="padding: 12px 0; color: #64748b; font-size: 14px;">Message</td>
                      <td style="padding: 12px 0; color: #1e293b;">${data.message}</td>
                    </tr>
                    ` : ""}
                  </table>

                  <div style="margin-top: 24px; padding: 16px; background: white; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <p style="margin: 0; font-size: 12px; color: #64748b;">
                      Submitted: ${new Date(timestamp).toLocaleString("en-US", {
                        dateStyle: "full",
                        timeStyle: "short"
                      })}
                    </p>
                  </div>
                </div>
              </div>
            `,
            TextBody: `
New Pilot Program Request
${data.isWaceMember ? "⭐ WACE MEMBER" : ""}

Name: ${fullName}
Email: ${data.email}
Organization: ${data.organization}
Type: ${formattedOrgType}
Location: ${data.city}, ${data.state}
WACE Member: ${data.isWaceMember ? "Yes" : "No"}
${data.message ? `Message: ${data.message}` : ""}

Submitted: ${new Date(timestamp).toLocaleString("en-US", { dateStyle: "full", timeStyle: "short" })}
            `.trim(),
            MessageStream: "outbound",
          }),
        });

        if (!emailResponse.ok) {
          const errorText = await emailResponse.text();
          console.error("Failed to send email notification:", errorText);
        } else {
          console.log("Email notification sent successfully");
        }
      } catch (emailError) {
        console.error("Email sending error:", emailError);
        // Continue even if email fails - we still want to return success to the user
      }
    } else {
      // Log to console if no Postmark API key (useful for development)
      console.log("========================================");
      console.log("NEW PILOT PROGRAM SIGNUP");
      console.log("========================================");
      console.log("Timestamp:", timestamp);
      console.log("Name:", fullName);
      console.log("Email:", data.email);
      console.log("Organization:", data.organization);
      console.log("Type:", formattedOrgType);
      console.log("City:", data.city);
      console.log("State:", data.state);
      console.log("WACE Member:", data.isWaceMember ? "Yes" : "No");
      if (data.message) console.log("Message:", data.message);
      console.log("========================================");
      console.log("Note: Set POSTMARK_API_KEY env var to enable email notifications");
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for your interest! We'll be in touch soon."
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Pilot signup error:", error);
    return NextResponse.json(
      { error: "Failed to process signup. Please try again." },
      { status: 500 }
    );
  }
}
