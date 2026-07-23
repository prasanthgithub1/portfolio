import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

type ContactRequest = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  company?: string;
};

function escapeHtml(value: string): string {
  const replacements: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };

  return value.replace(/[&<>"']/g, (character) => replacements[character]);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactRequest;

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const subject = body.subject?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    // Hidden honeypot field for basic bot protection
    if (body.company) {
      return NextResponse.json({ success: true });
    }

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        {
          success: false,
          message: "Please complete all required fields.",
        },
        { status: 400 },
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 },
      );
    }

    if (name.length > 100 || subject.length > 200 || message.length > 5000) {
      return NextResponse.json(
        {
          success: false,
          message: "One or more fields exceed the allowed length.",
        },
        { status: 400 },
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipient =
      process.env.CONTACT_TO_EMAIL ?? "hariprasanth.ahp@gmail.com";
    const sender =
      process.env.CONTACT_FROM_EMAIL ??
      "Hari Portfolio <onboarding@resend.dev>";

    if (!apiKey) {
      console.error("RESEND_API_KEY is missing.");

      return NextResponse.json(
        {
          success: false,
          message: "Email service is not configured.",
        },
        { status: 500 },
      );
    }

    const resend = new Resend(apiKey);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const { data, error } = await resend.emails.send({
      from: sender,
      to: [recipient],
      subject: `Portfolio enquiry: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #172033;">
          <h2>New portfolio contact message</h2>

          <table style="border-collapse: collapse; width: 100%; max-width: 650px;">
            <tr>
              <td style="padding: 10px; border: 1px solid #dddddd;">
                <strong>Name</strong>
              </td>
              <td style="padding: 10px; border: 1px solid #dddddd;">
                ${safeName}
              </td>
            </tr>

            <tr>
              <td style="padding: 10px; border: 1px solid #dddddd;">
                <strong>Email</strong>
              </td>
              <td style="padding: 10px; border: 1px solid #dddddd;">
                <a href="mailto:${safeEmail}">${safeEmail}</a>
              </td>
            </tr>

            <tr>
              <td style="padding: 10px; border: 1px solid #dddddd;">
                <strong>Subject</strong>
              </td>
              <td style="padding: 10px; border: 1px solid #dddddd;">
                ${safeSubject}
              </td>
            </tr>
          </table>

          <h3 style="margin-top: 24px;">Message</h3>

          <div style="padding: 16px; background: #f4f6fa; border-radius: 8px;">
            ${safeMessage}
          </div>

          <p style="margin-top: 24px; color: #667085;">
            This message was submitted through the Hari Prasanth portfolio website.
          </p>
        </div>
      `,
      text: `
New portfolio contact message

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
      `.trim(),
    });

    if (error) {
      console.error("Resend error:", error);

      return NextResponse.json(
        {
          success: false,
          message: "The email could not be sent. Please try again.",
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your message has been sent successfully.",
      emailId: data?.id,
    });
  } catch (error) {
    console.error("Contact route error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while sending the message.",
      },
      { status: 500 },
    );
  }
}