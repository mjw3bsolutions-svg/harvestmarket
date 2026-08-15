import { NextResponse } from "next/server";
import { site } from "@/data/site-content";

type ApplicationPayload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  brief?: string;
};

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    return NextResponse.json(
      {
        error:
          "Applications are not configured yet. Add WEB3FORMS_ACCESS_KEY to the server environment.",
      },
      { status: 503 },
    );
  }

  let body: ApplicationPayload;

  try {
    body = (await request.json()) as ApplicationPayload;
  } catch {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  const firstName = clean(body.firstName);
  const lastName = clean(body.lastName);
  const email = clean(body.email);
  const phone = clean(body.phone);
  const brief = clean(body.brief);

  if (!firstName || !lastName || !email || !phone || !brief) {
    return NextResponse.json(
      { error: "Please complete all fields." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const applicantName = `${firstName} ${lastName}`;

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `Employment application — ${applicantName}`,
      from_name: applicantName,
      email,
      replyto: email,
      phone,
      brief,
      to: site.email,
      message: [
        "New employee application from the Harvest Market website.",
        "",
        `First name: ${firstName}`,
        `Last name: ${lastName}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        "",
        "Brief:",
        brief,
      ].join("\n"),
    }),
  });

  const result = (await response.json().catch(() => null)) as {
    success?: boolean;
    message?: string;
  } | null;

  if (!response.ok || !result?.success) {
    return NextResponse.json(
      {
        error:
          result?.message ||
          "We could not send your application right now. Please try again or call the market.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
