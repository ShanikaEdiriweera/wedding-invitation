import { wedding } from '../content/wedding-details'
import { toUrlSlug } from '../lib/url-slug'

export { wedding }

// Date-only RSVP deadline, interpreted in the wedding's local time zone.
export const rsvpDeadline = '2026-12-01'

export const invitationExperience = {
  music: {
    src: `${import.meta.env.BASE_URL}music/wedding-music.mp3`,
    volume: 0.3,
  },
  openingDurationMs: 4100,
} as const

export const coupleDisplayName = `${wedding.couple.bride.displayName} & ${wedding.couple.groom.displayName}`
export const coupleFullNames = `${wedding.couple.bride.fullName} & ${wedding.couple.groom.fullName}`
export const invitationSlug = `${toUrlSlug(wedding.couple.bride.displayName)}-and-${toUrlSlug(wedding.couple.groom.displayName)}`
