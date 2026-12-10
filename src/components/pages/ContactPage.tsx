"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SITE_CONFIG } from "@/lib/constants";
import { trackLeadGenerated } from "@/lib/analytics";

const SERVICES = [
  "Website Development",
  "Custom Software & CRM",
  "Mobile App Development",
  "ERP / Operations Software",
  "SaaS Development",
  "AI & Automation",
  "Branding & Video",
  "Digital Marketing & SEO",
];

type Field = "fullName" | "email" | "message";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function problem(field: Field, value: string): string {
  const v = value.trim();
  if (field === "fullName") return v.length < 2 ? "Tell us your name." : "";
  if (field === "email") return !v ? "Add an email so we can reply." : !EMAIL_RE.test(v) ? "That email does not look complete. Check the part after the @." : "";
  return v.length < 10 ? "A sentence or two about the project is enough." : "";
}

const inputCls = (bad: boolean) =>
  `mt-2 block w-full border-0 border-b-2 bg-transparent px-0 py-3 text-lg outline-none transition-colors placeholder:text-[#0B0B0F]/35 focus:border-[#FF5A00] ${bad ? "border-[#B42318]" : "border-[#0B0B0F]/25"}`;

export function ContactPage() {
  const [formData, setFormData] = useState({ fullName: "", email: "", phone: "", serviceInterested: "Website Development", message: "" });
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Project pages link here with ?service=<name>.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("service");
    if (!wanted) return;
    const match = SERVICES.find((s) => s.toLowerCase().includes(wanted.toLowerCase().split(" ")[0]));
    if (!match) return;
    const t = setTimeout(() => setFormData((d) => ({ ...d, serviceInterested: match })), 0);
    return () => clearTimeout(t);
  }, []);

  const errors: Record<Field, string> = {
    fullName: problem("fullName", formData.fullName),
    email: problem("email", formData.email),
    message: problem("message", formData.message),
  };
  const show = (f: Field) => (touched[f] ? errors[f] : "");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ fullName: true, email: true, message: true });
    if (errors.fullName || errors.email || errors.message) return;
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          serviceInterested: formData.serviceInterested,
          message: formData.message,
          source: "contact_page",
        }),
      });
      if (!res.ok) {
        throw new Error("Your message did not go through. Call or WhatsApp us using the details on this page and we will pick it up there.");
      }
      setSubmitted(true);
      trackLeadGenerated({
        formName: "contact_page_form",
        serviceName: formData.serviceInterested || "General Enquiry",
        leadSource: "contact_page",
      });
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Call or WhatsApp us instead.");
    } finally {
      setLoading(false);
    }
  };

  const phoneHref = `tel:${SITE_CONFIG.contactPhonePrimary.replace(/[^\d+]/g, "")}`;

  return (
    <div className="bg-[#FFF9F4] text-[#0B0B0F] pt-[73px]">
      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-x-16 gap-y-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h1 className="v6-display text-[clamp(2.6rem,6vw,5rem)]">Tell us about your project.</h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-[#4B5563]">
                Send a short brief here, or skip the form and talk to us directly. We read every message ourselves.
              </p>

              <ul className="mt-10 border-t border-[#0B0B0F]/15">
                {SITE_CONFIG.whatsappUrl && (
                  <li className="border-b border-[#0B0B0F]/15">
                    <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="group flex items-baseline justify-between gap-4 py-5">
                      <span>
                        <span className="block text-sm text-[#4B5563]">Quickest reply</span>
                        <span className="v6-display text-2xl group-hover:text-[#FF5A00] transition-colors">WhatsApp us</span>
                      </span>
                      <span aria-hidden="true" className="text-xl text-[#0B0B0F]/40 group-hover:text-[#FF5A00]">→</span>
                    </a>
                  </li>
                )}
                <li className="border-b border-[#0B0B0F]/15">
                  <a href={phoneHref} className="group flex items-baseline justify-between gap-4 py-5">
                    <span>
                      <span className="block text-sm text-[#4B5563]">Call</span>
                      <span className="v6-display text-2xl group-hover:text-[#FF5A00] transition-colors">{SITE_CONFIG.contactPhonePrimary}</span>
                    </span>
                    <span aria-hidden="true" className="text-xl text-[#0B0B0F]/40 group-hover:text-[#FF5A00]">→</span>
                  </a>
                </li>
                <li className="border-b border-[#0B0B0F]/15">
                  <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="group flex items-baseline justify-between gap-4 py-5">
                    <span className="min-w-0">
                      <span className="block text-sm text-[#4B5563]">Email</span>
                      <span className="v6-display block break-all text-2xl group-hover:text-[#FF5A00] transition-colors">{SITE_CONFIG.contactEmail}</span>
                    </span>
                    <span aria-hidden="true" className="text-xl text-[#0B0B0F]/40 group-hover:text-[#FF5A00]">→</span>
                  </a>
                </li>
              </ul>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#4B5563]">
                Your details are used only to reply to you about this project.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white p-6 shadow-[0_30px_70px_-40px_rgba(11,11,15,0.35)] ring-1 ring-[#0B0B0F]/8 sm:p-10">
                {submitted ? (
                  <div role="status" className="py-12">
                    <h2 className="v6-display text-4xl">Thanks, we have your message.</h2>
                    <p className="mt-5 max-w-md text-lg leading-relaxed text-[#4B5563]">
                      We will read it and reply to {formData.email} with questions or a plan. If it is urgent, WhatsApp or call us.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                      <Link href="/portfolio" className="text-base font-semibold underline decoration-[#FF5A00] decoration-2 underline-offset-8 hover:text-[#FF5A00]">Look at our work while you wait</Link>
                      <Link href="/" className="text-base font-semibold underline decoration-[#FF5A00] decoration-2 underline-offset-8 hover:text-[#FF5A00]">Back to the homepage</Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-8" aria-label="Project enquiry">
                    <h2 className="v6-display text-3xl">Project brief</h2>

                    {errorMsg && (
                      <div role="alert" className="border-l-4 border-[#B42318] bg-[#FEF3F2] px-4 py-3 text-sm leading-relaxed text-[#7A271A]">{errorMsg}</div>
                    )}

                    <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
                      <div>
                        <label htmlFor="c-name" className="text-sm font-semibold">Your name</label>
                        <input id="c-name" type="text" autoComplete="name" required aria-invalid={!!show("fullName")} aria-describedby="c-name-err"
                          value={formData.fullName} onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} className={inputCls(!!show("fullName"))} />
                        <p id="c-name-err" className="mt-1 min-h-5 text-sm text-[#B42318]">{show("fullName")}</p>
                      </div>
                      <div>
                        <label htmlFor="c-email" className="text-sm font-semibold">Email</label>
                        <input id="c-email" type="email" autoComplete="email" required aria-invalid={!!show("email")} aria-describedby="c-email-err"
                          value={formData.email} onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputCls(!!show("email"))} />
                        <p id="c-email-err" className="mt-1 min-h-5 text-sm text-[#B42318]">{show("email")}</p>
                      </div>
                      <div>
                        <label htmlFor="c-phone" className="text-sm font-semibold">Phone or WhatsApp <span className="font-normal text-[#4B5563]">(optional)</span></label>
                        <input id="c-phone" type="tel" autoComplete="tel" value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={inputCls(false)} />
                      </div>
                      <div>
                        <label htmlFor="c-service" className="text-sm font-semibold">What do you need?</label>
                        <select id="c-service" value={formData.serviceInterested}
                          onChange={(e) => setFormData({ ...formData, serviceInterested: e.target.value })} className={`${inputCls(false)} cursor-pointer`}>
                          {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="c-message" className="text-sm font-semibold">About the project</label>
                      <textarea id="c-message" rows={4} required aria-invalid={!!show("message")} aria-describedby="c-message-err"
                        placeholder="What do you want to build or fix? Mention any existing website or software."
                        value={formData.message} onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })} className={`${inputCls(!!show("message"))} resize-y leading-relaxed`} />
                      <p id="c-message-err" className="mt-1 min-h-5 text-sm text-[#B42318]">{show("message")}</p>
                    </div>

                    <button type="submit" disabled={loading}
                      className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#0B0B0F] px-8 py-4 text-base font-bold text-white transition-colors hover:bg-[#FF5A00] disabled:cursor-wait disabled:opacity-60 sm:w-auto">
                      {loading ? "Sending…" : "Send project brief"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
