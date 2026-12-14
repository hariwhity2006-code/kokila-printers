import { NextRequest, NextResponse } from "next/server";
import { validateQuoteInput } from "@/lib/validation";
import {
  EmailActivationPendingError,
  EmailConfigurationError,
  formatISTTimestamp,
  sendQuoteEmail,
} from "@/lib/mailer";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { valid, errors, sanitized } = validateQuoteInput(body);

    if (!valid) {
      return NextResponse.json(
        {
          success: false,
          message: "Please correct the highlighted fields and try again.",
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

    await sendQuoteEmail({
      ...sanitized,
      submittedAt,
      originUrl,
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you! Your quotation request has been sent to Kokila Printers. We will contact you shortly.",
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
            "Email delivery is not configured on this server yet. Please contact us directly at +91 99761 58371 or kokilaprinterskpm@gmail.com.",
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

    console.error("[API /api/quote] Failed to deliver quote email:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          "We could not deliver your quote request right now. Please try again or call us directly at +91 99761 58371.",
      },
      { status: 500 }
    );
  }
}
