import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Clause, EMAIL, ENTITY, LegalPage } from "@/components/legal-page";

export const metadata: Metadata = pageMetadata({
  title: "Terms and Conditions",
  description: "The terms that apply to Store & Scale website builds, Shopify stores, hosting and store care plans, content and ad creative services in Australia.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and conditions"
      updated="2 December 2026"
      intro={
        <>
          <p>
            These terms apply to your use of storeandscale.com and to the services provided by {ENTITY} (&ldquo;Store &amp; Scale&rdquo;, &ldquo;we&rdquo;,
            &ldquo;us&rdquo;). By accepting a quote, paying an invoice or using our services, you agree to these terms. Your written quote forms part of
            this agreement. If your quote and these terms differ, your quote applies.
          </p>
        </>
      }
    >
      <Clause n={1} title="Our services">
        <ul>
          <li>Shopify store design, setup and product loading.</li>
          <li>Custom website design and development.</li>
          <li>Single page websites and single product Shopify stores.</li>
          <li>Content creation and ad creatives for social media and Meta ads.</li>
          <li>Monthly hosting, updates and Shopify store care plans.</li>
        </ul>
        <p>The exact scope of your project, including page or product counts, apps and features, is set out in your quote.</p>
      </Clause>

      <Clause n={2} title="Prices and GST">
        <p>
          All prices are in Australian dollars and exclude GST, which is added to your invoice. Prices shown on our site are starting prices. Your
          quote confirms the final price for your project.
        </p>
        <p>
          Current starting prices: single page website or single product store from $859. Shopify stores: Starter from $1,999 (up to 10 products),
          Growth from $3,499 (up to 20 products) and Premium from $5,999 (up to 50 products). Custom websites: Starter from $1,999, Growth from $2,999
          and Premium from $6,999.
        </p>
      </Clause>

      <Clause n={3} title="Payments">
        <p>
          A deposit, as stated in your quote, is due before work starts. The balance is due before your site or store goes live, unless your quote says
          otherwise. We may pause work or delay launch while an invoice is overdue.
        </p>
      </Clause>

      <Clause n={4} title="Monthly plans">
        <p>
          Every website includes a monthly hosting plan, from $59 a month for Hosting or $99 a month for Hosting + Updates. Every Shopify store includes
          a Store Care plan from $59 a month. Plans are billed monthly in advance and renew automatically until cancelled.
        </p>
        <p>
          You can cancel a plan by emailing {EMAIL} at least 7 days before your next billing date. Your plan continues until the end of the paid month.
          We do not refund part months. If you cancel hosting, we can hand over your site files once all invoices are paid.
        </p>
        <p>We may change plan prices with 30 days&rsquo; written notice. The change will not affect a billing period you have already paid for.</p>
      </Clause>

      <Clause n={5} title="Shopify and other third-party costs">
        <p>
          Shopify stores need a paid Shopify plan, which you pay to Shopify directly. Paid apps, themes, domains, stock images, fonts and advertising
          spend are also paid by you unless your quote says otherwise. We are not responsible for changes, outages or pricing set by Shopify, Meta,
          Google or other third-party platforms.
        </p>
      </Clause>

      <Clause n={6} title="Free monthly blog">
        <p>
          Growth and Premium Shopify stores include one blog post a month while your Store Care plan is active. Unused posts do not roll over and have
          no cash value.
        </p>
      </Clause>

      <Clause n={7} title="Your responsibilities">
        <ul>
          <li>Give us accurate information, content, product details, images and logins when we need them.</li>
          <li>Review and approve work within a reasonable time. Delays on your side may move your launch date.</li>
          <li>Make sure you have the right to use any content, images, logos or trademarks you give us.</li>
          <li>Make sure your products, claims and ads follow Australian law and the rules of the platforms you use.</li>
        </ul>
      </Clause>

      <Clause n={8} title="Changes and revisions">
        <p>
          Your quote sets out what is included. Requests outside that scope, such as extra pages, extra products or new features, are quoted
          separately before we start them.
        </p>
      </Clause>

      <Clause n={9} title="Ownership">
        <p>
          You keep ownership of everything you give us. Once your project is paid in full, you own the final design, content and creatives we made for
          you. We keep ownership of our own tools, code libraries, templates and methods, and you get a licence to use them as part of your site or
          store. We may show your project in our portfolio and marketing unless you ask us not to in writing.
        </p>
      </Clause>

      <Clause n={10} title="Results">
        <p>
          We build sites, stores, content and ads to perform well, but we cannot guarantee sales, rankings, leads, views or advertising results. Figures
          shown on our site are results from past projects and our own campaigns, and your results may differ.
        </p>
      </Clause>

      <Clause n={11} title="Refunds and Australian Consumer Law">
        <p>
          Deposits cover time we reserve and work we start, so they are not refundable once work has begun, except where the law requires. If you are
          unhappy with our work, email {EMAIL} and we will work with you to fix it. Nothing in these terms excludes, restricts or changes any right or
          remedy you have under the Australian Consumer Law.
        </p>
      </Clause>

      <Clause n={12} title="Liability">
        <p>
          To the extent the law allows, we are not liable for indirect or consequential loss, including lost profits, lost revenue or lost data. Our
          total liability to you for any claim is limited to the amount you paid us in the 12 months before the claim. This does not limit any
          guarantee or remedy under the Australian Consumer Law that cannot be excluded.
        </p>
      </Clause>

      <Clause n={13} title="Confidentiality">
        <p>
          We each keep the other&rsquo;s confidential information private, including logins, business information and pricing, during our work together
          and for 3 years after it ends.
        </p>
      </Clause>

      <Clause n={14} title="Ending our agreement">
        <p>
          Either of us can end an ongoing service with written notice as set out above. We may suspend or end services if invoices remain unpaid after
          we have reminded you, or if our services are used for anything unlawful. You pay for work completed up to the date the agreement ends.
        </p>
      </Clause>

      <Clause n={15} title="Events outside our control">
        <p>We are not responsible for delays caused by events outside our reasonable control, such as platform outages, internet failures or natural disasters.</p>
      </Clause>

      <Clause n={16} title="Disputes and governing law">
        <p>
          If a dispute comes up, we both agree to try to resolve it in good faith for 30 days before taking legal action. These terms are governed by the
          laws of Victoria, Australia.
        </p>
      </Clause>

      <Clause n={17} title="Changes to these terms">
        <p>
          We may update these terms from time to time. The version on this page applies from its &ldquo;Last updated&rdquo; date. Changes do not affect a
          project already quoted and accepted. See also our{" "}
          <Link href="/privacy" className="font-semibold text-espresso underline underline-offset-4">
            privacy policy
          </Link>
          .
        </p>
      </Clause>

      <Clause n={18} title="Contact us">
        <p>
          {ENTITY}. Email {EMAIL}.
        </p>
      </Clause>
    </LegalPage>
  );
}
