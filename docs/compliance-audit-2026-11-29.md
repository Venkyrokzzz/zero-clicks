# Zero Clicks review service: compliance check (29 November 2026)

This is an engineering audit of the V1 Google review workflow, not a legal opinion. It distinguishes controls verified in code from business decisions that still need an owner and legal review. Recheck the linked policies before onboarding clients because they can change.

## Google Business Profile API rules

| Requirement | Evidence and action | Status |
| --- | --- | --- |
| Authorisation to manage a venue and reply for a client | OAuth connection and location selection are tied to the signed-in account. The publisher checks the original review resource, current connection and Google reply before writing. | Implemented in code; confirm each client's authority during onboarding. |
| Specific, express consent before automatic replies | The owner must enable **Automatically publish routine replies** in Settings. The server records the venue and activation time; automatic drafts and the publisher recheck both. Earlier reviews are excluded from autopublish. A new OAuth grant or venue switch clears the old opt-in. | Implemented. Keep the owner-facing copy explicit and retain consent evidence. |
| Easy disassociation | Dashboard disconnect removes the stored Google connection and tokens. This release also clears automatic-publishing consent, so a later reconnection needs a new opt-in. | Implemented; test in production with a real account. |
| Stored API content limited to 30 calendar days | A scheduled cleanup now clears Google review identifiers, reviewer details, rating, text, drafts, reply text and related content after 28 days. Old Google reviews are not reimported. Non-content sent/status timestamps remain. | Implemented in code; verify scheduler execution and database result in production. |
| Google content security and restricted use | Google tokens and review data live in server-side storage. Review content is used to produce and display replies, not for lead generation. | Review access controls, backups, logs and service-provider retention separately. The current inbox API also calculates counts from stored reviews; assess Google's restriction on aggregating stored Content before relying on those metrics. |
| Content and branding | Replies must follow Google's prohibited/restricted content rules. Do not imply Google endorses Zero Clicks or copy its interface. | Editorial and marketing review required. |

Source: [Google Business Profile APIs policies](https://developers.google.com/my-business/content/policies).

## UK GDPR and possible EU GDPR

| Area | Current position | Follow-up before paid client onboarding |
| --- | --- | --- |
| Roles and lawful basis | The venue decides the purpose of public review replies. Zero Clicks processes reviewer data to provide that service. Zero Clicks separately controls its own account, billing and enquiry data. | Document the precise controller/processor split and lawful basis for each processing purpose. Check whether EU GDPR applies if offering to EU venues or targeting EU customers. |
| Processor agreement | Terms and Privacy Policy are published, but a complete Article 28 data processing agreement is not verified. | Have a suitable written controller–processor agreement with each venue. Include processing instructions, subprocessors, security, assistance, deletion/return, breach support and audits. |
| Privacy information | Privacy page lists data categories, source of Google reviews, purpose, providers, review-detail retention, rights and contact email. | Add the business's full contact details, documented lawful bases, transfer mechanism and a precise account/billing retention schedule after these are confirmed. Give venue clients wording they can use to inform reviewers. |
| Special category/sensitive text | A review could mention health, disability or allegations. Serious reviews are routed to owner attention. | Minimise what is sent to Gemini, establish an appropriate handling basis where required, and assess whether a DPIA is needed. Avoid public replies that repeat sensitive details. |
| International transfers and suppliers | Clerk, Google/Gemini, Supabase, Stripe, Vercel and Resend are named. | Record data regions, each supplier's DPA and subprocessors, UK/EU transfer mechanism and any required transfer assessment. Do not promise UK-only storage without evidence. |
| Security and rights | Tenant checks and server-side tokens exist. A privacy contact is published. | Verify production RLS/service-role exposure, access logs, backup retention, breach response, export/deletion workflow, and subject-access handling. |
| Automated decisions and AI transparency | Routine replies can be generated and posted after owner opt-in; serious items are held. | Explain AI involvement to venue clients. Review the EU AI Act for any EU deployment; do not assume ordinary review replies require a public AI label. |

Sources: [ICO privacy notice guide](https://ico.org.uk/for-organisations/advice-for-small-organisations/privacy-notices-and-cookies/how-to-write-a-privacy-notice-and-what-goes-in-it), [ICO controller/processor contracts](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/contracts), [ICO AI and data protection](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/explaining-decisions-made-with-artificial-intelligence/part-1-the-basics-of-explaining-ai/legal-framework/), [EU GDPR territorial scope](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/application-gdpr_en), [European Commission AI Act transparency FAQ](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act).

## Other UK rules to check

- **PECR marketing:** A pub's public email address is not blanket permission for cold marketing. Sole traders and some partnerships are individual subscribers and generally need consent or a valid soft opt-in; corporate subscribers have different rules, but identification and an opt-out still matter. Do not reuse imported Google review data for prospecting. [ICO business-to-business marketing](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/).
- **Cookies and analytics:** Authentication storage may be necessary; check the actual analytics and any future pixels for cookies or device access before adding them. Non-essential analytics cookies generally require consent. [ICO cookies guidance](https://ico.org.uk/media/for-organisations/guide-to-pecr/guidance-on-the-use-of-cookies-and-similar-technologies-1-0.pdf).
- **Subscription terms:** Current offer is aimed at businesses. If Zero Clicks sells to consumers, review the UK consumer subscription cancellation and information requirements separately; do not assume the business-only flow covers them. [GOV.UK subscription contracts guidance](https://www.gov.uk/government/publications/subscription-contracts).

## Operational checks after deployment

1. Confirm the scheduled GitHub Action and the daily Vercel Cron both call the protected poll endpoint. GitHub's actual run times have been less frequent than its configured 30-minute schedule, so the Vercel trigger provides a separate daily path. Alert on failed runs; a code-level 28-day rule is insufficient if both schedulers stop.
2. Confirm expired Google rows have null review content and `publication_blocked = true`, while sent activity timestamps remain.
3. Disconnect and reconnect a test venue. Automatic publishing must remain off until the owner explicitly turns it on again.
4. Import a fresh test review and confirm the owner inbox, automatic routing and publisher still work. Do not publish a fabricated review to Google.
5. Check Supabase backups, database logs and Sentry for review text or OAuth tokens. The database cleanup does not erase external copies or historical backups.

## Release limit

This release addresses a material content-retention gap and reconnection consent. It does **not** establish full GDPR compliance by itself. The written processor agreement, lawful-basis record, transfer review, full business contact details and production retention verification remain open.
