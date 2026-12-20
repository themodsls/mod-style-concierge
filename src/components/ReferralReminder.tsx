import { getActiveReferral, referralReminderText } from '../lib/tracker'

export function ReferralReminder({ className = '' }: { className?: string }) {
  const referral = getActiveReferral()
  const text = referralReminderText(referral)
  if (!text) return null

  return (
    <p
      className={`mt-3 max-w-xl font-body text-sm leading-relaxed text-charcoal/70 ${className}`.trim()}
    >
      {text}
    </p>
  )
}
