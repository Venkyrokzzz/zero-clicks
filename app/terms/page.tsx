import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service — Zero Clicks",
  description: "Terms and conditions for using Zero Clicks services.",
  alternates: { canonical: "https://www.0-clicks.uk/terms" },
  robots: { index: true, follow: false },
};

const LAST_UPDATED = "29 November 2026";

export default function TermsPage() {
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
            Terms of Service
          </h1>
          <p style={{ ...pStyle, color: "var(--text-muted)", marginTop: 0 }}>
            Last updated: {LAST_UPDATED}
          </p>

          <p style={pStyle}>
            These Terms of Service govern your use of the Zero Clicks service operated by Venkatesh Surampudi
            trading as Zero Clicks (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;), United Kingdom.
            By signing up or using our service, you agree to these terms.
          </p>

          <h2 style={h2Style}>1. The Service</h2>
          <p style={pStyle}>
            Zero Clicks manages Google review replies for UK hospitality businesses. After you connect an
            authorised Google Business Profile, the service imports reviews and prepares replies. If you
            explicitly enable automatic publishing for a venue, routine replies at any star rating can be
            posted to Google without individual approval. Reviews flagged for attention stay as private
            drafts until you review and approve them. You can change the venue setting in your dashboard.
          </p>

          <h2 style={h2Style}>2. Trial Period</h2>
          <p style={pStyle}>
            Eligible new client accounts receive a 30-day trial starting when the account is created.
            No payment is required to start that trial. Continued use after it ends requires an active
            subscription. Your dashboard shows your trial and subscription status.
          </p>

          <h2 style={h2Style}>3. Fees and Payment</h2>
          <p style={pStyle}>
            The price and any setup fee for your chosen plan are shown before you confirm payment in
            Stripe Checkout. The current public plans include Founding at £35 per month with no setup fee
            for eligible venues, and Standard at £55 per month plus a £499 one-time setup fee. Founding
            checkout becomes available after the venue&apos;s first successful Google reply. Subscriptions
            renew according to the billing period shown at checkout. Billing and payment history are
            available from the Stripe customer portal linked in your dashboard.
          </p>

          <h2 style={h2Style}>4. Your Responsibilities</h2>
          <p style={pStyle}>
            You are responsible for: (a) ensuring you have the right to connect your Google Business Profile
            to our service; (b) deciding whether to enable automatic publishing for each venue and
            checking replies held for attention; (c) ensuring replies comply with Google&apos;s review
            policies and applicable UK law;
            (d) keeping your account credentials secure.
          </p>
          <p style={pStyle}>
            You must not use Zero Clicks to post false, misleading, or defamatory content in response to
            reviews. You remain solely responsible for the content of any reply posted to your Google
            Business Profile through our service.
          </p>

          <h2 style={h2Style}>5. AI-Generated Content</h2>
          <p style={pStyle}>
            Zero Clicks uses Google Gemini where available to prepare replies to written reviews, with
            built-in wording as a fallback. Rating-only reviews use built-in wording. Automated checks
            route some reviews for your attention, but neither AI nor these checks can guarantee that
            every reply is accurate or appropriate. If you enable automatic publishing, routine replies
            may be posted without your review. You should monitor published replies and adjust or pause
            automatic publishing if it does not suit your venue.
          </p>

          <h2 style={h2Style}>6. Google Business Profile Access</h2>
          <p style={pStyle}>
            To use the service, you grant Zero Clicks limited OAuth access to your Google Business Profile
            to read reviews and post replies for a venue you authorise. We also use the Google account
            email and location details needed to manage that connection. You may revoke access via your
            Zero Clicks dashboard or directly via your Google account settings at
            myaccount.google.com/permissions.
          </p>

          <h2 style={h2Style}>7. Data and Confidentiality</h2>
          <p style={pStyle}>
            We process review text, reviewer names, and your business details to provide the service.
            We use service providers to host the site, manage accounts and billing, store records,
            and generate replies. We do not sell your personal data.
            Full details are in our <a href="/privacy" style={{ color: "var(--accent)" }}>Privacy Policy</a>.
          </p>

          <h2 style={h2Style}>8. Cancellation</h2>
          <p style={pStyle}>
            You can manage or cancel an active subscription through the billing portal linked from your
            dashboard, or contact us at{" "}
            <a href="mailto:zeroclicks.hq@gmail.com" style={{ color: "var(--accent)" }}>zeroclicks.hq@gmail.com</a>.
            The effective cancellation date and any remaining paid access are shown by Stripe. You can
            disconnect Google in your dashboard and ask us to delete account data, subject to records
            we must retain for legal or accounting reasons.
          </p>

          <h2 style={h2Style}>9. Limitation of Liability</h2>
          <p style={pStyle}>
            Zero Clicks is a sole trader operation. Our total liability to you for any claim arising from
            use of the service is limited to the fees you paid in the 3 months preceding the claim.
            We are not liable for: loss of revenue or profits; reputational damage arising from approved
            replies; service interruptions beyond our reasonable control (including Google API outages);
            or indirect or consequential losses.
          </p>

          <h2 style={h2Style}>10. Changes to the Service</h2>
          <p style={pStyle}>
            We may update these Terms at any time. Material changes will be communicated by email at
            least 14 days before they take effect. Continued use of the service after that date constitutes
            acceptance of the updated Terms. If you do not accept the changes, you may cancel without penalty
            during the notice period.
          </p>

          <h2 style={h2Style}>11. Governing Law</h2>
          <p style={pStyle}>
            These Terms are governed by the laws of England and Wales. Any disputes will be subject to
            the exclusive jurisdiction of the courts of England and Wales.
          </p>

          <h2 style={h2Style}>12. Contact</h2>
          <p style={pStyle}>
            Zero Clicks is operated by Venkatesh Surampudi, United Kingdom.
            For any questions about these Terms:{" "}
            <a href="mailto:zeroclicks.hq@gmail.com" style={{ color: "var(--accent)" }}>zeroclicks.hq@gmail.com</a>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
