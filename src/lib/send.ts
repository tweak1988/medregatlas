import { site } from "@/lib/site";

// Formspree endpoint. Replace with your form ID after signing up at formspree.io
// Example: https://formspree.io/f/xyzabcde
const FORMSPREE = "";

export async function sendEnquiry(data: { name: string; email: string; message: string }) {
  if (FORMSPREE) {
    const res = await fetch(FORMSPREE, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        message: data.message,
        _subject: `MedRegAtlas enquiry from ${data.name}`,
      }),
    });
    if (!res.ok) throw new Error("Form service rejected the message");
    return { ok: true as const, via: "formspree" as const };
  }

  // Fallback: open the visitor's mail client with the message pre-filled.
  // Works immediately, no account needed. The message arrives when they press Send in their mail app.
  const subject = encodeURIComponent(`MedRegAtlas enquiry from ${data.name}`);
  const body = encodeURIComponent(`From: ${data.name} <${data.email}>\n\n${data.message}`);
  const href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  window.location.href = href;
  return { ok: true as const, via: "mailto" as const };
}
