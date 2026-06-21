"use client";

import Link from "next/link";
import { useState } from "react";
import { siteData } from "@/data/site-data";
import { COMPANY_CONTACT } from "@/data/company-contact";
import Logo from "./Logo";
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import PinterestIcon from '@mui/icons-material/Pinterest';
import YouTubeIcon from '@mui/icons-material/YouTube';

export default function Footer() {
  const [showNewsletterModal, setShowNewsletterModal] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const productSections = siteData.filter((s) => s.section === "products");
  const serviceSections = siteData.filter((s) => s.section === "services");
  const supportSections = siteData.filter((s) => s.section === "support");
  const aboutSections = siteData.filter((s) => s.section === "about");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <>
      {showNewsletterModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
          onClick={() => { setShowNewsletterModal(false); setSubscribed(false); setEmail(""); }}
        >
          <div
            className="bg-canvas w-full max-w-md p-8 relative border border-hairline"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => { setShowNewsletterModal(false); setSubscribed(false); setEmail(""); }}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-soft-cloud flex items-center justify-center text-mute transition"
            >✕</button>

            {subscribed ? (
              <div className="flex flex-col items-center text-center py-6">
                <div className="w-16 h-16 rounded-full bg-soft-cloud flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="heading-lg mb-2">You&apos;re Subscribed!</h3>
                <p className="caption-md mb-6">Welcome to the SIGNTRAFFIC™ newsletter. Check your inbox for a confirmation email.</p>
                <button
                  onClick={() => { setShowNewsletterModal(false); setSubscribed(false); setEmail(""); }}
                  className="btn-primary"
                >Done</button>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <Logo linked={false} className="h-10 w-auto mx-auto" />
                  <h3 className="heading-lg mt-3 mb-1 text-center">Join Our Newsletter</h3>
                  <p className="caption-md text-center">Get exclusive tips, offers, and updates delivered straight to your inbox.</p>
                </div>
                <form onSubmit={handleSubscribe} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="caption-sm uppercase tracking-wide text-ink">Full Name <span className="text-sale">*</span></label>
                    <input type="text" required placeholder="John Smith" className="border border-hairline px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ink focus:border-transparent transition bg-soft-cloud" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="caption-sm uppercase tracking-wide text-ink">Email Address <span className="text-sale">*</span></label>
                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@company.com" className="border border-hairline px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ink focus:border-transparent transition bg-soft-cloud" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="caption-sm uppercase tracking-wide text-ink">I&apos;m interested in</label>
                    <select className="border border-hairline px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ink focus:border-transparent transition bg-soft-cloud text-ink">
                      <option value="general">General Updates</option>
                      <option value="products">New Products</option>
                      <option value="offers">Exclusive Offers</option>
                      <option value="franchise">Franchise News</option>
                      <option value="careers">Career Opportunities</option>
                    </select>
                  </div>
                  <label className="flex items-start gap-2 cursor-pointer mt-1">
                    <input type="checkbox" required className="mt-0.5 accent-ink" />
                    <span className="caption-sm leading-relaxed">I agree to receive email communications from SIGNTRAFFIC™. I can unsubscribe at any time.</span>
                  </label>
                  <button type="submit" className="btn-primary mt-1">Subscribe Now →</button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      <footer className="bg-canvas hairline-top">
        <div className="page-container py-10 sm:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-8 items-start">

            {/* Brand Card */}
            <div className="xl:col-span-3 flex flex-col items-start text-left">
              <Logo href="/" className="h-12 sm:h-14 w-auto" />
              <p className="caption-md mt-2 italic">Make Your Statement</p>

              <div className="w-full mt-6 pt-6 border-t border-hairline flex flex-col gap-4 text-sm text-ink">
                <div>
                  <p className="body-strong text-xs uppercase tracking-wide mb-1">Contact</p>
                  {COMPANY_CONTACT.phones.map((phone) => (
                    <a key={phone} href={`tel:${phone.replace(/-/g, "")}`} className="block link-md no-underline hover:underline">
                      {phone}
                    </a>
                  ))}
                </div>
                <div>
                  <p className="body-strong text-xs uppercase tracking-wide mb-1">Address</p>
                  <p className="leading-relaxed caption-md">{COMPANY_CONTACT.address}</p>
                  <p className="leading-relaxed mt-1 caption-md">{COMPANY_CONTACT.manufacturingUnit}</p>
                </div>
                <div>
                  <p className="body-strong text-xs uppercase tracking-wide mb-1">Email</p>
                  {COMPANY_CONTACT.emails.map((email) => (
                    <a key={email} href={`mailto:${email}`} className="block link-md no-underline hover:underline break-all">
                      {email}
                    </a>
                  ))}
                </div>
              </div>

              <p className="body-md mt-4">
                Join the SIGNTRAFFIC Newsletter for exclusive content, tips, and more!
              </p>
              <button
                onClick={() => setShowNewsletterModal(true)}
                className="btn-primary text-sm mt-4"
              >
                Sign Up
              </button>
            </div>

            {/* Link Columns */}
            <div className="md:col-span-1 xl:col-span-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                <div className="flex flex-col gap-2">
                  <h4 className="body-strong text-sm mb-1">Services</h4>
                  {serviceSections.map((sec) => (
                    <Link key={sec.slug} href={`/${sec.slug}`} className="caption-md hover:text-ink transition leading-snug">
                      {sec.title}
                    </Link>
                  ))}
                </div>

                <div className="flex flex-col gap-2">
                  <h4 className="body-strong text-sm mb-1">Products</h4>
                  {productSections.map((sec) => (
                    <Link key={sec.slug} href={`/${sec.slug}`} className="caption-md hover:text-ink transition leading-snug">
                      {sec.title}
                    </Link>
                  ))}
                </div>

                <div className="flex flex-col gap-2">
                  <h4 className="body-strong text-sm mb-1">Help &amp; Support</h4>
                  {supportSections.map((sec) => (
                    <Link key={sec.slug} href={`/${sec.slug}`} className="caption-md hover:text-ink transition leading-snug">
                      {sec.title}
                    </Link>
                  ))}
                </div>

                <div className="flex flex-col gap-2">
                  <h4 className="body-strong text-sm mb-1">About Us</h4>
                  {aboutSections.map((sec) => (
                    <Link key={sec.slug} href={`/${sec.slug}`} className="caption-md hover:text-ink transition leading-snug">
                      {sec.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Get Started */}
            <div className="xl:col-span-3 flex flex-col gap-6">
              <div className="bg-soft-cloud p-5 flex flex-col items-center gap-3">
                <p className="body-strong text-center">Get Started Today!</p>
                <Link href="/contact-us" className="btn-secondary text-sm text-center">
                  Get Your Quote
                </Link>
              </div>

              <div>
                <p className="body-strong text-sm mb-3">Follow Us</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Facebook", short: <FacebookIcon fontSize="small" />, href: "https://facebook.com" },
                    { label: "X", short: <XIcon fontSize="small" />, href: "https://x.com" },
                    { label: "LinkedIn", short: <LinkedInIcon fontSize="small" />, href: "https://linkedin.com" },
                    { label: "Instagram", short: <InstagramIcon fontSize="small" />, href: "https://instagram.com" },
                    { label: "Pinterest", short: <PinterestIcon fontSize="small" />, href: "https://pinterest.com" },
                    { label: "YouTube", short: <YouTubeIcon fontSize="small" />, href: "https://youtube.com" },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="w-10 h-10 rounded-full bg-soft-cloud hover:bg-hairline flex items-center justify-center transition text-ink"
                    >
                      {s.short}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hairline-top bg-canvas text-mute py-4">
          <div className="page-container flex flex-col md:flex-row items-center justify-between gap-3 text-[9px] sm:text-xs font-medium">
            <p className="text-center md:text-left">© 2026 SIGNTRAFFIC International, Inc. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              <Link href="/privacy-policy" className="hover:text-ink transition">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-ink transition">Website Terms of Use</Link>
              <Link href="/search" className="hover:text-ink transition">Site Search</Link>
              <Link href="/ada-notice" className="hover:text-ink transition">ADA Notice</Link>
              <Link href="/privacy-choices" className="hover:text-ink transition">Your Privacy Choices</Link>
              <Link href="/sitemap" className="hover:text-ink transition">Sitemap</Link>
            </div>
            <p className="text-stone text-center md:text-right">Powered by Scorpion</p>
          </div>
        </div>
      </footer>
    </>
  );
}
