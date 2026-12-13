import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/enquiry-schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check the highlighted fields.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const enquiry = parsed.data;

    // =========================================================================
    // PLACEHOLDER: EMAIL / CRM INTEGRATION
    // Replace or enable one of the integrations below using environment variables.
    //
    // Option A: Resend Email API (npm install resend or fetch REST API)
    // if (process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL) {
    //   await fetch("https://api.resend.com/emails", {
    //     method: "POST",
    //     headers: {
    //       Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({
    //       from: "Gowin Buildworks <contact@gowinbuildworkers.com>",
    //       to: [process.env.ENQUIRY_TO_EMAIL],
    //       subject: `New Enquiry: ${enquiry.projectType} in ${enquiry.plotLocation}`,
    //       text: JSON.stringify(enquiry, null, 2),
    //     }),
    //   });
    // }
    //
    // Option B: Google Sheets / Zapier / Make Webhook
    // if (process.env.ENQUIRY_WEBHOOK_URL) {
    //   await fetch(process.env.ENQUIRY_WEBHOOK_URL, {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({ ...enquiry, submittedAt: new Date().toISOString() }),
    //   });
    // }
    // =========================================================================

    console.info("[Enquiry Received]", {
      name: enquiry.name,
      projectType: enquiry.projectType,
      plotLocation: enquiry.plotLocation,
      budgetRange: enquiry.budgetRange,
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you! Our engineering team will reach out within one business day.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to process your enquiry right now. Please call or WhatsApp us.",
      },
      { status: 500 }
    );
  }
}
