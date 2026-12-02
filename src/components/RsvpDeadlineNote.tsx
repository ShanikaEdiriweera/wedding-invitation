import { rsvpDeadline, wedding } from '../config/wedding'
import { formatRsvpDeadline, isDatePastInTimeZone } from '../lib/event-time'

export function RsvpDeadlineNote({ className }: { className?: string }) {
  if (isDatePastInTimeZone(rsvpDeadline, wedding.eventTimeZone)) return null
  return <p className={className}>Please RSVP by {formatRsvpDeadline(rsvpDeadline)}</p>
}
