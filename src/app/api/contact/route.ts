import { NextRequest, NextResponse } from "next/server";
import { validateContactInput } from "@/lib/validation";
import {
  EmailActivationPendingError,
  EmailConfigurationError,
  formatISTTimestamp,
  sendContactEmail,
} from "@/lib/mailer";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { valid, errors, sanitized } = validateContactInput(body);

    if (!valid) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check the form fields and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    const submittedAt = formatISTTimestamp(new Date());
    const originUrl =
      request.headers.get("origin") ||
      process.env.URL ||
      request.nextUrl.origin;

    await sendContactEmail({
      ...sanitized,
      submittedAt,
      originUrl,
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you for reaching out! Your message has been sent to Kokila Printers.",
        submittedAt,
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof EmailActivationPendingError) {
      return NextResponse.json(
        {
          success: false,
          code: "EMAIL_ACTIVATION_PENDING",
          message: error.message,
        },
        { status: 503 }
      );
    }

    if (error instanceof EmailConfigurationError) {
      return NextResponse.json(
        {
          success: false,
          code: "EMAIL_NOT_CONFIGURED",
          message:
            "Email delivery is not configured on this server yet. Please reach us via phone (+91 99761 58371) or WhatsApp.",
        },
        { status: 503 }
      );
    }

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request payload.",
        },
        { status: 400 }
      );
    }

    console.error("[API /api/contact] Failed to deliver contact email:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to send your message right now. Please try again or contact us on +91 99761 58371.",
      },
      { status: 500 }
    );
  }
}
