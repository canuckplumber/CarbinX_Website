import { ContactForm } from "@/components/contact-form";

export const metadata = {
  title: "Contact",
  description: "Request a quote, technical drawings, or deployment estimate from CarbinX.",
};

export default function ContactPage() {
  return (
    <section>
      <div className="mx-auto max-w-3xl px-6 pt-20 pb-24 md:pt-28">
        <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">Contact</p>
        <h1 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-5xl">
          Talk to engineering.
        </h1>
        <p className="mt-6 text-lg text-ink/70">
          Tell us about your boiler load and timeline. We respond within two
          business days with a sized proposal or a follow-up call.
        </p>

        <ContactForm />

        <div className="mt-16 border-t border-line pt-8 text-sm text-ink/60">
          <p>
            Or email{" "}
            <a href="mailto:support@carbinx.com" className="text-brand hover:underline">
              support@carbinx.com
            </a>{" "}
            directly.
          </p>
        </div>
      </div>
    </section>
  );
}
