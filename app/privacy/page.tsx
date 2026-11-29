import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Zero Clicks collects, uses and protects your data.",
  alternates: { canonical: "https://www.0-clicks.uk/privacy" },
  robots: { index: true, follow: false },
};

const LAST_UPDATED = "29 November 2026";

export default function PrivacyPage() {
  const h2Style: React.CSSProperties = {
    fontSize: "1.15rem",
    fontWeight: 700,
    color: "var(--text-primary)",
    marginTop: "40px",
    marginBottom: "12px",
    letterSpacing: "-0.02em",
  };
  const pStyle: React.CSSProperties = {
    fontSize: "0.95rem",
    color: "var(--text-secondary)",
    lineHeight: 1.75,
    marginBottom: "16px",
    fontFamily: "var(--font-body)",
  };

  return (
    <>

      <main style={{ minHeight: "100vh", background: "var(--bg)", paddingTop: "120px", paddingBottom: "100px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 24px" }}>
          <p style={{ fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--font-mono)", marginBottom: "16px" }}>
            Legal
          </p>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.04em", color: "var(--text-primary)", marginBottom: "8px" }}>
            Privacy Policy
          </h1>
          <p style={{ ...pStyle, color: "var(--text-muted)", marginTop: 0 }}>
            Last updated: {LAST_UPDATED}
          </p>

          <p style={pStyle}>
            Zero Clicks (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates the website at{" "}
            <a href="https://www.0-clicks.uk" style={{ color: "var(--accent)" }}>www.0-clicks.uk</a>.
            This page explains what personal data we collect, why we collect it, and your rights under the UK GDPR.
          </p>

          <h2 style={h2Style}>1. What we collect</h2>
          <p style={pStyle}>
            <strong>Enquiries:</strong> Your name, email address, venue details and the message you send us.
            We use these details to respond to your enquiry and arrange onboarding if you ask us to.
          </p>
          <p style={pStyle}>
            <strong>Call requests:</strong> When you request a call, we collect the contact details and availability you submit so we can respond directly by email.
          </p>
          <p style={pStyle}>
            <strong>Site analytics:</strong> Vercel Analytics records page visits and basic technical and
            referral information so we can understand use of the site. Links containing tracking parameters
            may be included in that information.
          </p>
          <p style={pStyle}>
            <strong>Client accounts and Google connection:</strong> Clerk handles sign-in. We store your account
            and venue details, the Google account email and OAuth access and refresh tokens needed to read
            reviews and publish replies for the venue you connect. We receive review text, rating,
            reviewer name and review identifiers from the Google Business Profile account you authorise.
            We store those details, generated drafts and publication status in our client database.
          </p>
          <p style={pStyle}>
            <strong>Billing:</strong> Stripe processes subscription checkout and billing. We store the
            Stripe customer ID and subscription status needed to manage access; payment details are entered
            with Stripe.
          </p>

          <h2 style={h2Style}>2. How we use your data</h2>
          <p style={pStyle}>
            We use enquiry details to reply and arrange requested calls. For clients, we use account,
            billing, Google review and connection data to operate the review reply service, show the owner
            inbox and maintain an audit of replies. Review text, rating and venue context may be sent to
            Google Gemini to generate a reply when AI drafting is enabled; the reviewer name is not included
            in that request. The business owner chooses
            whether to authorise automatic posting of routine replies; reviews needing attention remain
            for owner approval. We do not sell your personal data.
          </p>

          <h2 style={h2Style}>3. Data storage &amp; retention</h2>
          <p style={pStyle}>
            Enquiries are scheduled for deletion after 12 months. Disconnecting Google deletes the
            connection record and its stored tokens and switches off automatic posting. Google-sourced
            review details and generated reply text are cleared from our active database after 28 days;
            non-content activity records, such as whether a reply was sent and when, may remain while
            needed to operate the account or meet legal obligations. Account and billing records may
            also be retained while needed for those purposes. Contact us to request deletion of personal
            data associated with your account.
          </p>

          <h2 style={h2Style}>4. Third-party services</h2>
          <p style={pStyle}>
            We use the following third-party services to operate the site:
          </p>
          <ul style={{ ...pStyle, paddingLeft: "20px" }}>
            <li>Clerk — account sign-in and session management</li>
            <li>Google Business Profile APIs — review import and reply publication for connected venues</li>
            <li>Google Gemini — AI reply generation when enabled; otherwise the service uses its built-in wording</li>
            <li>Supabase — client accounts, review records and contact enquiries</li>
            <li>Stripe — subscription checkout and billing</li>
            <li>Vercel — website hosting and site analytics</li>
            <li>Resend — contact form email notifications when configured</li>
          </ul>

          <h2 style={h2Style}>5. Your rights</h2>
          <p style={pStyle}>
            Under the UK GDPR, you have the right to access, correct, or delete any personal data we
            hold about you. You can also object to processing or request a data export. To exercise
            any of these rights, email us at{" "}
            <a href="mailto:zeroclicks.hq@gmail.com" style={{ color: "var(--accent)" }}>zeroclicks.hq@gmail.com</a>.
            We will respond within one month. You can also complain to the UK Information
            Commissioner&apos;s Office at <a href="https://ico.org.uk/make-a-complaint/" style={{ color: "var(--accent)" }}>ico.org.uk</a>.
          </p>

          <h2 style={h2Style}>6. Cookies</h2>
          <p style={pStyle}>
            Clerk uses cookies and similar storage to keep you signed in and protect your account.
            We also store a <code>localStorage</code> preference for your light or dark theme.
            We do not use advertising cookies.
          </p>

          <h2 style={h2Style}>7. Contact</h2>
          <p style={pStyle}>
            Zero Clicks is operated by Venkatesh Surampudi, United Kingdom.
            For privacy enquiries:{" "}
            <a href="mailto:zeroclicks.hq@gmail.com" style={{ color: "var(--accent)" }}>zeroclicks.hq@gmail.com</a>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
