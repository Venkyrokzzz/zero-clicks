// Keep a margin below Google's 30-calendar-day limit for stored API content.
export const GOOGLE_REVIEW_RETENTION_DAYS = 28

export function googleReviewCutoff(now = new Date()): string {
  return new Date(now.getTime() - GOOGLE_REVIEW_RETENTION_DAYS * 24 * 60 * 60 * 1000).toISOString()
}

export function isRecentGoogleReview(createTime: unknown, now = new Date()): boolean {
  if (typeof createTime !== 'string') return false
  const created = Date.parse(createTime)
  return Number.isFinite(created) && created >= Date.parse(googleReviewCutoff(now)) && created <= now.getTime()
}

// Keep only non-content activity metadata, such as whether a reply was sent.
export const expiredGoogleReviewFields = {
  external_id: null,
  reviewer_name: null,
  rating: null,
  sentiment: null,
  review_text: null,
  summary: null,
  draft_response: null,
  replied_text: null,
  google_created_at: null,
  google_review_resource: null,
  escalation_reason: null,
  attention_reason: null,
  publication_message: null,
  google_reply_state: null,
  draft_claim_id: null,
  draft_claim_until: null,
  publish_claim_id: null,
  publish_claim_until: null,
  publication_blocked: true,
} as const
