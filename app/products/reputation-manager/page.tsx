import type { Metadata } from 'next';
import ReputationLaunch from '@/components/reputation/ReputationLaunch';
export const metadata: Metadata = {
  title: 'Reputation Manager',
  description: 'Reputation Manager by Zero Clicks can reply to routine Google reviews automatically when enabled. Flagged concerns wait in the owner inbox for approval.',
  alternates: { canonical: 'https://www.0-clicks.uk/products/reputation-manager' },
};
export default function Page() { return <ReputationLaunch page="product"/>; }
