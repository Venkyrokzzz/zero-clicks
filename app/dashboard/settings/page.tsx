'use client'

import { useState, useEffect } from 'react'
import { ratingOnlyReply } from '@/lib/reviewDraftDefaults'

const TONES = [
  { value: 'warm-professional', label: '☀️ Warm & Professional', desc: 'Friendly but polished. Works for most pubs.' },
  { value: 'formal', label: '🎩 Formal', desc: 'Structured and business-like.' },
  { value: 'casual', label: '🍺 Casual', desc: 'Relaxed and conversational.' },
]

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    tone: 'warm-professional',
    autoPublishRoutine: false,
    canEnableAutomaticPublishing: false,
    signature: '',
  })
  const [savedAutoPublish, setSavedAutoPublish] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    fetch('/api/settings')
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then(data => { setSettings(data); setSavedAutoPublish(data.autoPublishRoutine) })
      .catch(() => setError('Could not load settings. Refresh to try again.'))
      .finally(() => setLoading(false))
  }, [])

  async function handleSave() {
    setSaving(true)
    setSaved(false)
    setError('')
    try {
      const response = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tone: settings.tone, signature: settings.signature,
          autoPublishRoutine: settings.autoPublishRoutine === savedAutoPublish ? undefined : settings.autoPublishRoutine,
        }),
      })
      if (!response.ok) {
        const result = await response.json().catch(() => null)
        throw new Error(result?.error || 'Could not save settings.')
      }
      setSavedAutoPublish(settings.autoPublishRoutine)
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not save settings.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <PageShell><p style={{ color: '#a1a1aa' }}>Loading...</p></PageShell>

  return (
    <PageShell>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '8px' }}>Settings</h1>
      <p style={{ color: '#a1a1aa', marginBottom: '36px' }}>Set the tone and signature for your reply drafts.</p>

      {/* Tone */}
      <Section title="Reply tone">
        <div style={{ display: 'grid', gap: '12px' }}>
          {TONES.map(t => (
            <button
              key={t.value}
              onClick={() => setSettings(s => ({ ...s, tone: t.value }))}
              style={{
                padding: '14px 18px',
                borderRadius: '10px',
                border: settings.tone === t.value ? '2px solid #f59e0b' : '2px solid rgba(255,255,255,0.08)',
                background: settings.tone === t.value ? 'rgba(245,158,11,0.08)' : 'rgba(255,255,255,0.03)',
                textAlign: 'left',
                cursor: 'pointer',
                color: '#fff',
              }}
            >
              <div style={{ fontWeight: 600, marginBottom: '2px' }}>{t.label}</div>
              <div style={{ fontSize: '0.85rem', color: '#a1a1aa' }}>{t.desc}</div>
            </button>
          ))}
        </div>
      </Section>

      <Section title="Google replies">
        <Toggle
          label="Automatically publish routine replies"
          desc="Allow Zero Clicks to post routine replies on your connected Google venue without individual approval. Ratings without comments use a default for each star rating. Reviews needing attention stay private until you approve them."
          checked={settings.autoPublishRoutine}
          disabled={saving || (!settings.canEnableAutomaticPublishing && !settings.autoPublishRoutine)}
          onChange={v => setSettings(s => ({ ...s, autoPublishRoutine: v }))}
        />
        {!settings.canEnableAutomaticPublishing && <p style={{ color: '#a1a1aa' }}>Automatic replies are paused until publishing is available and the Google venue is connected.</p>}
        <p style={{ color: '#a1a1aa' }}>Applies to reviews left after you turn it on. You can switch it off here.</p>
        {settings.autoPublishRoutine && !savedAutoPublish && <p style={{ color: '#fbbf24' }}>
          Saving this setting authorises Zero Clicks to publish routine replies to your connected Google Business Profile without reviewing each one. Reviews needing attention will wait for your approval.
        </p>}
        <details>
          <summary>See the five rating-only replies</summary>
          <ul>
            {[5, 4, 3, 2, 1].map(rating => <li key={rating}><strong>{rating} {rating === 1 ? 'star' : 'stars'}</strong> · {ratingOnlyReply(rating)}</li>)}
          </ul>
        </details>
      </Section>

      {/* Signature */}
      <Section title="Signature">
        <p style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '10px' }}>
          Added to the end of every reply. e.g. <em>— Sarah, The Old Fountain</em>
        </p>
        <input
          type="text"
          value={settings.signature || ''}
          onChange={e => setSettings(s => ({ ...s, signature: e.target.value }))}
          placeholder="— Your name, Business name"
          style={{
            width: '100%',
            padding: '10px 14px',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.12)',
            background: 'rgba(255,255,255,0.04)',
            color: '#fff',
            fontSize: '1rem',
            boxSizing: 'border-box',
          }}
        />
      </Section>

      {error && <p role="alert">{error}</p>}
      <button
        onClick={handleSave}
        disabled={saving}
        style={{
          padding: '12px 28px',
          borderRadius: '8px',
          background: saved ? '#22c55e' : '#f59e0b',
          color: '#000',
          fontWeight: 700,
          fontSize: '1rem',
          border: 'none',
          cursor: saving ? 'not-allowed' : 'pointer',
          opacity: saving ? 0.7 : 1,
          transition: 'background 0.3s',
        }}
      >
        {saved ? '✓ Saved' : saving ? 'Saving...' : 'Save settings'}
      </button>
    </PageShell>
  )
}

function Toggle({ label, desc, checked, disabled, onChange }: { label: string; desc: string; checked: boolean; disabled: boolean; onChange: (v: boolean) => void }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div>
        <div style={{ fontWeight: 500, marginBottom: '2px' }}>{label}</div>
        <div style={{ fontSize: '0.85rem', color: '#a1a1aa' }}>{desc}</div>
      </div>
      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          width: '48px', height: '26px', borderRadius: '13px', border: 'none', cursor: 'pointer',
          background: checked ? '#f59e0b' : 'rgba(255,255,255,0.12)',
          position: 'relative', flexShrink: 0, marginLeft: '16px', transition: 'background 0.2s',
        }}
      >
        <span style={{
          position: 'absolute', top: '3px', left: checked ? '25px' : '3px',
          width: '20px', height: '20px', borderRadius: '50%', background: '#fff', transition: 'left 0.2s',
        }} />
      </button>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '32px' }}>
      <h2 style={{ fontSize: '1rem', fontWeight: 600, color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>{title}</h2>
      {children}
    </div>
  )
}

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: '100vh', color: '#fff', padding: '40px 24px 80px' }}>
      <div style={{ maxWidth: '640px', margin: '0 auto' }}>{children}</div>
    </div>
  )
}
