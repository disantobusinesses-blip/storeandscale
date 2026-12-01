import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Store & Scale collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-40 pt-36 text-[17px] leading-relaxed text-[#3d342d]">
      <h1 className="font-display text-5xl uppercase leading-none text-ink">Privacy policy</h1>
      <p className="mt-6">
        Store &amp; Scale is a business name of AI Capital Holdings Pty Ltd (ABN 38 693 023 371). This policy explains how we handle
        personal information under the Australian Privacy Principles.
      </p>
      <h2 className="mt-10 text-2xl font-bold text-ink">What we collect</h2>
      <p className="mt-3">
        When you request a quote we collect your name, email address, business details and the information you give us about your
        project. Our site also uses analytics to understand how visitors use it.
      </p>
      <h2 className="mt-10 text-2xl font-bold text-ink">How we use it</h2>
      <p className="mt-3">
        We use your information to prepare and send your quote, deliver our services, and reply to your questions. We do not sell your
        information.
      </p>
      <h2 className="mt-10 text-2xl font-bold text-ink">Access and contact</h2>
      <p className="mt-3">
        To access or correct your information, or to make a complaint, email{" "}
        <a href="mailto:hello@storeandscale.com" className="font-semibold text-espresso underline underline-offset-4">
          hello@storeandscale.com
        </a>
        .
      </p>
    </article>
  );
}
