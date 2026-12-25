export const runtime = "nodejs";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }

  entry.count += 1;
  return false;
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanEnv(value: string | undefined): string | undefined {
  return value?.trim().replace(/^["']|["']$/g, "");
}

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    if (isRateLimited(clientIp)) {
      return Response.json(
        { error: "Too many messages sent. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    if (!body || typeof body !== "object") {
      return Response.json({ error: "Invalid request body." }, { status: 400 });
    }

    const data = body as Record<string, unknown>;

    // Honeypot trap: silently accept bot submissions without sending mail
    if (typeof data.website === "string" && data.website.trim().length > 0) {
      return Response.json({ ok: true });
    }

    const name = typeof data.name === "string" ? stripHeaderBreaks(data.name) : "";
    const email = typeof data.email === "string" ? stripHeaderBreaks(data.email) : "";
    const phone = typeof data.phone === "string" ? stripHeaderBreaks(data.phone) : "";
    const message = typeof data.message === "string" ? data.message.trim() : "";
    const rawServices = Array.isArray(data.services) ? data.services : [];

    const services = rawServices
      .filter((item): item is string => typeof item === "string")
      .map((item) => stripHeaderBreaks(item))
      .filter((item) => item.length > 0 && item.length <= 60)
      .slice(0, 10);

    if (name.length < 2 || name.length > 100) {
      return Response.json(
        { error: "Please enter a valid name (2 to 100 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 254) {
      return Response.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (phone.length > 30) {
      return Response.json(
        { error: "Phone number must be 30 characters or fewer." },
        { status: 400 }
      );
    }

    if (message.length < 5 || message.length > 5000) {
      return Response.json(
        { error: "Please enter a message between 5 and 5000 characters." },
        { status: 400 }
      );
    }

    const resendApiKey = cleanEnv(process.env.RESEND_API_KEY);
    const fromEmail =
      cleanEnv(process.env.RESEND_FROM_EMAIL) ||
      "xDeveloper Portfolio <contact@xdeveloper.space>";
    const receiverEmail =
      cleanEnv(process.env.CONTACT_TO_EMAIL) || "itsimran.dev@gmail.com";

    if (!resendApiKey) {
      return Response.json(
        {
          error:
            "Email service is not configured yet. Please set RESEND_API_KEY in .env.local.",
        },
        { status: 503 }
      );
    }

    const servicesText = services.length > 0 ? services.join(", ") : "Not specified";

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || "Not provided");
    const safeServices = escapeHtml(servicesText);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [receiverEmail],
        reply_to: email,
        subject: `New Portfolio Inquiry from ${name}`,
        text: [
          `New Contact Form Submission`,
          `---------------------------`,
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone || "Not provided"}`,
          `Services: ${servicesText}`,
          ``,
          `Message:`,
          message,
        ].join("\n"),
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #111; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
            <div style="background: #0a0a0a; color: #fff; padding: 20px 24px;">
              <p style="margin: 0; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #D4FF59;">xDeveloper Portfolio</p>
              <h2 style="margin: 6px 0 0; font-size: 20px;">New Contact Inquiry</h2>
            </div>
            <div style="padding: 24px; background: #ffffff;">
              <p style="margin: 0 0 10px;"><strong>Name:</strong> ${safeName}</p>
              <p style="margin: 0 0 10px;"><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
              <p style="margin: 0 0 10px;"><strong>Phone:</strong> ${safePhone}</p>
              <p style="margin: 0 0 18px;"><strong>Services:</strong> ${safeServices}</p>
              <div style="padding: 16px; background: #f9fafb; border-radius: 8px; border: 1px solid #f3f4f6;">
                <p style="margin: 0 0 6px; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #6b7280;">Message</p>
                <p style="margin: 0; line-height: 1.6;">${safeMessage}</p>
              </div>
            </div>
          </div>
        `,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!resendResponse.ok) {
      const errorPayload = (await resendResponse.json().catch(() => null)) as {
        message?: string;
        name?: string;
      } | null;
      console.error("Resend API error:", resendResponse.status, errorPayload);

      const reason = errorPayload?.message
        ? ` (Resend ${resendResponse.status}: ${errorPayload.message})`
        : ` (Resend ${resendResponse.status})`;

      const clientMessage =
        resendResponse.status === 401 || resendResponse.status === 403
          ? `Email service configuration error. Check RESEND_API_KEY and verified sender domain.${reason}`
          : `Unable to send your message right now.${reason}`;

      return Response.json({ error: clientMessage }, { status: 502 });
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact form email error:", error);
    const isTimeout =
      error instanceof Error &&
      (error.name === "TimeoutError" || error.name === "AbortError");
    return Response.json(
      {
        error: isTimeout
          ? "Email request timed out. Please try again."
          : "Unable to send your message right now. Please try again later.",
      },
      { status: isTimeout ? 504 : 500 }
    );
  }
}
