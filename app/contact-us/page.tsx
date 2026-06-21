"use client";

import Link from "next/link";
import { useState } from "react";
import PageHero from "@/app/components/PageHero";
import PageShell from "@/app/components/PageShell";
import AnimatedSection, { AnimatedItem } from "@/app/components/AnimatedSection";
import Logo from "@/app/components/Logo";
import { COMPANY_CONTACT } from "@/data/company-contact";

const QUICK_LINKS = [
  { label: "FAQs", desc: "Common questions answered", href: "/faq" },
  { label: "Help & Support", desc: "Guides and resources", href: "/support" },
  { label: "Order Status", desc: "Track your project", href: "/customer-support/order-status" },
  { label: "Find a Location", desc: "750+ centers worldwide", href: "/worldwide" },
];

const HELP_TOPICS = [
  { title: "Request a Quote", desc: "Tell us about your signage project and get a custom estimate.", subject: "quote" },
  { title: "Customer Support", desc: "Questions about an existing order or account.", subject: "support" },
  { title: "Career Opportunities", desc: "Explore open roles at SIGNTRAFFIC locations.", subject: "careers" },
  { title: "Franchise Information", desc: "Learn about owning a SIGNTRAFFIC franchise.", subject: "franchise" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "general",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const setSubject = (subject: string) => {
    setForm((prev) => ({ ...prev, subject }));
    setSubmitted(false);
  };

  return (
    <>
      <PageHero
        badge="Get In Touch"
        title="Contact SIGNTRAFFIC™"
        description="Questions, quotes, support, or careers — reach out and a member of our team will respond within 1–2 business days."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
        variant="gradient"
      />

      <PageShell className="bg-slate-50/50">
        <AnimatedSection>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 -mt-2">
            {QUICK_LINKS.map((link, i) => (
              <AnimatedItem key={link.href} delay={i * 0.06}>
                <Link
                  href={link.href}
                  className="block rounded-xl border border-hairline bg-canvas p-4 hover:border-hairline hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300 text-center"
                >
                  <p className="font-bold text-ink text-sm">{link.label}</p>
                  <p className="text-mute text-xs mt-0.5">{link.desc}</p>
                </Link>
              </AnimatedItem>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="flex flex-col items-center text-center py-16 px-8 bg-canvas rounded-2xl shadow-sm border border-hairline">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-5">
                  <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-ink mb-2">Thank You!</h2>
                <p className="text-mute text-sm max-w-sm mb-6">
                  Your message has been received. A SIGNTRAFFIC team member will contact you within{" "}
                  <span className="font-semibold text-ink">1–2 business days</span>.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", phone: "", company: "", subject: "general", message: "" });
                  }}
                  className="btn-primary text-white font-bold px-8 py-3 rounded-full transition text-sm"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <div className="bg-canvas rounded-2xl shadow-sm border border-hairline px-6 sm:px-8 py-8">
                <h2 className="text-xl font-bold text-ink mb-1">Send Us a Message</h2>
                <p className="text-mute text-sm mb-6">
                  Fill out the form below and we&apos;ll route your inquiry to the right team.
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-mute uppercase tracking-wide">Full Name <span className="text-sale">*</span></label>
                      <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="John Smith" className="border border-hairline rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ink bg-slate-50" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-mute uppercase tracking-wide">Company</label>
                      <input type="text" name="company" value={form.company} onChange={handleChange} placeholder="Your Business Name" className="border border-hairline rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ink bg-slate-50" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-mute uppercase tracking-wide">Email <span className="text-sale">*</span></label>
                      <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="john@company.com" className="border border-hairline rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ink bg-slate-50" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-mute uppercase tracking-wide">Phone</label>
                      <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" className="border border-hairline rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ink bg-slate-50" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-mute uppercase tracking-wide">How can we help? <span className="text-sale">*</span></label>
                    <select name="subject" required value={form.subject} onChange={handleChange} className="border border-hairline rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ink bg-slate-50 text-ink">
                      <option value="general">General Inquiry</option>
                      <option value="quote">Request a Quote</option>
                      <option value="support">Customer Support</option>
                      <option value="careers">Career Opportunities</option>
                      <option value="franchise">Franchise Information</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-mute uppercase tracking-wide">Message <span className="text-sale">*</span></label>
                    <textarea name="message" required value={form.message} onChange={handleChange} rows={5} placeholder="Tell us about your project, question, or how we can help..." className="border border-hairline rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ink bg-slate-50 resize-none" />
                  </div>
                  <button type="submit" className="btn-primary text-white font-bold px-8 py-3.5 rounded-full transition shadow-md self-start text-sm">
                    Submit Message →
                  </button>
                </form>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-canvas rounded-2xl border border-hairline shadow-sm p-6 flex flex-col items-center">
              <Logo linked={false} className="h-14 w-auto mb-4" />
              <h3 className="font-bold text-ink mb-4 self-start w-full">Contact Information</h3>
              <div className="flex flex-col gap-4 w-full">
                <div className="flex gap-3">
                  <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                    <span className="text-ink text-xs font-bold">P</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-mute uppercase tracking-wide">Phone</p>
                    {COMPANY_CONTACT.phones.map((phone) => (
                      <a key={phone} href={`tel:${phone.replace(/-/g, "")}`} className="block text-ink font-semibold text-sm hover:text-ink transition">
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                    <span className="text-ink text-xs font-bold">E</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-mute uppercase tracking-wide">Email</p>
                    {COMPANY_CONTACT.emails.map((email) => (
                      <a key={email} href={`mailto:${email}`} className="block text-ink font-semibold text-sm hover:text-ink transition break-all">
                        {email}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                    <span className="text-ink text-xs font-bold">A</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-mute uppercase tracking-wide">Address</p>
                    <p className="text-ink font-semibold text-sm leading-relaxed">{COMPANY_CONTACT.address}</p>
                    <p className="text-mute text-sm leading-relaxed mt-2">{COMPANY_CONTACT.manufacturingUnit}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl border border-blue-100 p-6">
              <h3 className="font-bold text-blue-900 mb-2">What can we help with?</h3>
              <p className="text-blue-800 text-sm mb-4">
                Select a topic below to pre-fill your inquiry type, or browse our support resources.
              </p>
              <div className="flex flex-col gap-2">
                {HELP_TOPICS.map((topic) => (
                  <button
                    key={topic.subject}
                    type="button"
                    onClick={() => setSubject(topic.subject)}
                    className="text-left rounded-lg bg-canvas border border-blue-100 px-4 py-3 hover:border-hairline hover:shadow-sm transition"
                  >
                    <p className="font-semibold text-ink text-sm">{topic.title}</p>
                    <p className="text-mute text-xs mt-0.5">{topic.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <p className="text-mute text-xs leading-relaxed px-1">
              Visit our{" "}
              <Link href="/worldwide" className="text-ink underline hover:text-red-700">worldwide locations</Link>{" "}
              or call us directly for the fastest response.
            </p>
          </div>
        </div>
        </AnimatedSection>
      </PageShell>
    </>
  );
}
