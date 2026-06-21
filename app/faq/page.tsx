import PageHero from "@/app/components/PageHero";
import PageShell from "@/app/components/PageShell";
import FAQSection from "@/app/components/FAQSection";
import CTABanner from "@/app/components/CTABanner";
import AnimatedQuickLinks from "@/app/components/AnimatedQuickLinks";

const FAQ_ITEMS = [
  {
    question: "What types of signs does SIGNTRAFFIC offer?",
    answer: "We offer a full range of signage including exterior building signs, channel letters, pylon signs, digital displays, vehicle wraps, banners, trade show displays, interior décor, ADA-compliant signs, and more.",
  },
  {
    question: "How do I request a quote?",
    answer: "You can request a quote by filling out our contact form, calling your local SIGNTRAFFIC center, or visiting any of our 10+ locations pan India. Our team will discuss your needs and provide a customized estimate.",
  },
  {
    question: "How long does it take to produce and install a sign?",
    answer: "Turnaround times vary by project complexity and materials. Simple banners may be ready in a few days, while custom illuminated signs may take several weeks. Your local center will provide a timeline during consultation.",
  },
  {
    question: "Do you handle permits and installation?",
    answer: "Yes. Our installation services include site surveys, permit assistance, professional installation, and ongoing maintenance. We ensure your signage meets all local codes and regulations.",
  },
  {
    question: "What materials do you use for commercial signs?",
    answer: "We use premium materials including aluminum, acrylic, PVC, coroplast, stainless steel, LED modules, vinyl graphics, and tension fabric depending on your project's durability and aesthetic requirements.",
  },
  {
    question: "Can SIGNTRAFFIC help with design?",
    answer: "Absolutely. Our in-house graphic designers work with you from concept to completion, creating custom designs that align with your brand identity and communication goals.",
  },
  {
    question: "Do products and services vary by location?",
    answer: "Yes. Products and services may vary by location. Please reach out to your local SIGNTRAFFIC center for specific offerings and pricing in your area.",
  },
  {
    question: "How do I find my nearest SIGNTRAFFIC location?",
    answer: "Visit our Worldwide page to find centers across the US, Canada, UK, Australia, and more. You can also contact us directly and we'll connect you with the nearest location.",
  },
];

const QUICK_LINKS = [
  { label: "Contact Us", href: "/contact-us", desc: "Send us a message" },
  { label: "Help & Support", href: "/support", desc: "Resources and guides" },
  { label: "Order Status", href: "/customer-support/order-status", desc: "Track your order" },
  { label: "File Preparation", href: "/resources/file-preparation", desc: "Artwork guidelines" },
];

export default function FAQPage() {
  return (
    <>
      <PageHero
        badge="Help Center"
        title="Frequently Asked Questions"
        subtitle="Answers to common questions about our signs and services"
        description="Find quick answers below. If you need more help, our support team is ready to assist."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ" },
        ]}
        variant="gradient"
      />
      <PageShell>
        <AnimatedQuickLinks links={QUICK_LINKS} />
        <FAQSection items={FAQ_ITEMS} />
        <CTABanner
          title="Still have questions?"
          description="Our team is ready to help you find the right signage solution."
          buttonLabel="Contact Us"
          buttonHref="/contact-us"
        />
      </PageShell>
    </>
  );
}
