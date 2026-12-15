// Contact form endpoint. The Discord webhook URL stays on the server,
// so it is never shipped to visitors' browsers.
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(10).max(500),
  // honeypot: real users never fill this hidden field
  website: z.string().max(500).optional(),
});

// very small in-memory rate limit: 5 messages / 10 min per IP
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

export async function POST(req: Request) {
  const webhook =
    process.env.DISCORD_WEBHOOK_URL ?? process.env.NEXT_PUBLIC_WEBHOOK;
  if (!webhook) {
    return NextResponse.json(
      { error: "Contact form is not configured" },
      { status: 500 }
    );
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many messages, please try again later" },
      { status: 429 }
    );
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }
  const { name, email, message, website } = parsed.data;
  if (website) return NextResponse.json({ ok: true }); // silently drop bots

  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      content: "@here",
      allowed_mentions: { parse: ["everyone"] },
      embeds: [
        {
          title: `Hello Samikshya, ${name} is trying to contact you`,
          description: "Here are the details:",
          color: 9175551,
          footer: { text: "Submitted at" },
          timestamp: new Date().toISOString(),
          fields: [
            { name: "Name", value: name, inline: false },
            { name: "Email", value: email, inline: false },
            { name: "Message", value: message, inline: false },
          ],
        },
      ],
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "Failed to send" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
