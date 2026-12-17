import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Clause, EMAIL, ENTITY, LegalPage } from "@/components/legal-page";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Store & Scale collects, uses, stores and protects your personal information, in line with the Australian Privacy Principles and the Privacy Act.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="2 December 2026"
      intro={
        <>
          <p>
            This policy explains how {ENTITY} (&ldquo;Store &amp; Scale&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, uses, stores and shares personal
            information when you visit storeandscale.com or use our services. We handle personal information in line with the Privacy Act 1988 (Cth)
            and the Australian Privacy Principles.
          </p>
        </>
      }
    >
      <Clause n={1} title="Information we collect">
        <p>
          <strong>Information you give us.</strong> When you request a quote, contact us or become a client, we may collect your name, email address,
          phone number, business name, website address, project details, billing details, and any brand assets, product information, photos or logins
          you share so we can deliver your project. Our quote form saves your name, business name, email and mobile number when you move past the
          contact step, and the options you pick when you reach the last question, before you send the form, so we can follow up if you get
          interrupted.
        </p>
        <p>
          <strong>Information collected automatically.</strong> When you use our site we may collect your IP address, device and browser type, pages
          viewed, time spent on pages, the site that referred you, and similar data through cookies and analytics tools.
        </p>
      </Clause>

      <Clause n={2} title="How we use your information">
        <ul>
          <li>To prepare quotes and reply to your enquiries.</li>
          <li>To design, build, host and maintain your website or Shopify store, and to create content and ad creatives.</li>
          <li>To send invoices, process payments and manage monthly plans.</li>
          <li>To improve our website and services, and understand how visitors use our site.</li>
          <li>To measure and improve our own advertising.</li>
          <li>To send you updates about our services, where you have agreed or where the law allows. You can unsubscribe at any time.</li>
          <li>To protect our site from spam and misuse, and to meet our legal obligations.</li>
        </ul>
      </Clause>

      <Clause n={3} title="Who we share it with: sub-processors and data processing">
        <p>We do not sell, rent or trade your personal information. We share it only with service providers (sub-processors) who process data on our behalf to help us run our business, such as:</p>
        <ul>
          <li>Website hosting and infrastructure providers (for example Vercel).</li>
          <li>Email delivery providers, so quote requests and messages reach us (for example Google Workspace).</li>
          <li>Payment processors (for example Stripe).</li>
          <li>Analytics and advertising platforms (for example Google Analytics and Meta).</li>
          <li>Spam protection services on our forms (for example Cloudflare).</li>
          <li>Platforms we build on for you, such as Shopify, where your project needs it.</li>
        </ul>
        <p>We may also disclose information where the law requires it, to protect our rights, or with your consent.</p>
      </Clause>

      <Clause n={4} title="Overseas storage">
        <p>
          Some of the providers above store data on servers outside Australia, including in the United States. We take reasonable steps to make sure
          these providers protect your information in a way that is consistent with the Australian Privacy Principles.
        </p>
      </Clause>

      <Clause n={5} title="AI tools">
        <p>
          We use AI tools to help with design, writing and building. Where we put project information into these tools, we only share what is needed
          to do the work. We do not sell your information to AI providers. If you would prefer we do not use AI tools on your project, tell us at{" "}
          {EMAIL}.
        </p>
      </Clause>

      <Clause n={6} title="Cookies and tracking">
        <p>
          Our site uses cookies and similar tools to remember preferences, understand how the site is used, and measure our advertising, including the
          Meta Pixel and Google Analytics. You can block or delete cookies in your browser settings. Some parts of the site may not work properly
          without them.
        </p>
      </Clause>

      <Clause n={7} title="Security and retention">
        <p>
          We take reasonable steps to protect your information from misuse, loss and unauthorised access, including secure hosting and encrypted
          connections. No method of storing or sending data is completely secure. We keep personal information only for as long as we need it for the
          purposes above or to meet legal obligations, then delete or de-identify it.
        </p>
      </Clause>

      <Clause n={8} title="Your rights">
        <p>
          You can ask to access the personal information we hold about you, ask us to correct it, or ask us to delete it where we are not required to
          keep it. You can also opt out of marketing messages at any time. To make a request, email {EMAIL}. We will respond within a reasonable time.
        </p>
      </Clause>

      <Clause n={9} title="Third-party links">
        <p>Our site links to client websites and other sites. We are not responsible for their privacy practices, so please read their policies.</p>
      </Clause>

      <Clause n={10} title="Under 18s">
        <p>Our services are for businesses and are not intended for anyone under 18. If we learn we have collected information from a child, we will delete it.</p>
      </Clause>

      <Clause n={11} title="Complaints">
        <p>
          If you have a privacy complaint, email {EMAIL} and we will work with you to resolve it. If you are not satisfied with our response, you can
          contact the Office of the Australian Information Commissioner at oaic.gov.au.
        </p>
      </Clause>

      <Clause n={12} title="Changes to this policy">
        <p>
          We may update this policy from time to time. The latest version will always be on this page with its &ldquo;Last updated&rdquo; date. See also our{" "}
          <Link href="/terms" className="font-semibold text-espresso underline underline-offset-4">
            terms and conditions
          </Link>
          .
        </p>
      </Clause>

      <Clause n={13} title="Contact us">
        <p>
          {ENTITY}. Email {EMAIL}.
        </p>
      </Clause>
    </LegalPage>
  );
}
