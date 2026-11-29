// One place for every planner vocabulary's display text, order and tone, so a
// status never renders as "preparing" in one view and "Preparing" in another.

import type {
  AdmissionModel,
  ApplicationStatus,
  ContactStatus,
  FeeWaiverStatus,
  FundingLevel,
  InterestLevel,
  LetterStatus,
  PlannerProgram,
  SopStatus,
} from '../types'

export type Tone = 'slate' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'sky'

export const INTEREST_ORDER: InterestLevel[] = ['dream', 'strong', 'interested', 'maybe', 'drop']

export const INTEREST_LABELS: Record<InterestLevel, string> = {
  dream: 'Dream',
  strong: 'Strong Interest',
  interested: 'Interested',
  maybe: 'Maybe',
  drop: 'Drop',
}

export const INTEREST_TONES: Record<InterestLevel, Tone> = {
  dream: 'rose',
  strong: 'indigo',
  interested: 'sky',
  maybe: 'slate',
  drop: 'slate',
}

export const APPLICATION_ORDER: ApplicationStatus[] = [
  'considering',
  'researching',
  'contacting_faculty',
  'preparing',
  'fee_unpaid',
  'submitted',
  'interview',
  'offer',
  'waitlisted',
  'rejected',
  'withdrawn',
]

export const APPLICATION_LABELS: Record<ApplicationStatus, string> = {
  considering: 'Considering',
  researching: 'Researching',
  contacting_faculty: 'Contacting Faculty',
  preparing: 'Preparing Application',
  fee_unpaid: 'Applied, Fee Unpaid',
  submitted: 'Submitted',
  interview: 'Interview',
  offer: 'Offer',
  waitlisted: 'Waitlisted',
  rejected: 'Rejected',
  withdrawn: 'Withdrawn',
}

export const APPLICATION_TONES: Record<ApplicationStatus, Tone> = {
  considering: 'slate',
  researching: 'sky',
  contacting_faculty: 'indigo',
  preparing: 'amber',
  fee_unpaid: 'amber',
  submitted: 'emerald',
  interview: 'emerald',
  offer: 'emerald',
  waitlisted: 'amber',
  rejected: 'rose',
  withdrawn: 'slate',
}

/** Statuses that mean the application actually went out (dashboard tile). Not
 *  fee_unpaid: until the fee is paid, the school doesn't have it. */
export const SUBMITTED_STATUSES: ApplicationStatus[] = ['submitted', 'interview', 'offer', 'waitlisted', 'rejected']

/** Statuses that are the school's answer. */
export const DECISION_STATUSES: ApplicationStatus[] = ['offer', 'waitlisted', 'rejected']

export const CONTACT_ORDER: ContactStatus[] = [
  'not_contacted',
  'planning',
  'drafted',
  'sent',
  'replied',
  'meeting_scheduled',
  'no_response',
  'not_contacting',
]

export const CONTACT_LABELS: Record<ContactStatus, string> = {
  not_contacted: 'Not Contacted',
  planning: 'Planning to Contact',
  drafted: 'Email Drafted',
  sent: 'Email Sent',
  replied: 'Replied',
  meeting_scheduled: 'Meeting Scheduled',
  no_response: 'No Response',
  not_contacting: 'Not Contacting',
}

export const CONTACT_TONES: Record<ContactStatus, Tone> = {
  not_contacted: 'slate',
  planning: 'sky',
  drafted: 'amber',
  sent: 'indigo',
  replied: 'emerald',
  meeting_scheduled: 'emerald',
  no_response: 'rose',
  not_contacting: 'slate',
}

export const LETTER_ORDER: LetterStatus[] = [
  'not_requested',
  'requested',
  'agreed',
  'invitation_sent',
  'reminded',
  'received',
  'declined',
]

export const LETTER_LABELS: Record<LetterStatus, string> = {
  not_requested: 'Not requested',
  requested: 'Asked',
  agreed: 'Agreed to write',
  invitation_sent: 'Invitation sent',
  reminded: 'Reminder sent',
  received: 'Letter received',
  declined: 'Declined',
}

export const LETTER_TONES: Record<LetterStatus, Tone> = {
  not_requested: 'slate',
  requested: 'sky',
  agreed: 'indigo',
  invitation_sent: 'amber',
  reminded: 'amber',
  received: 'emerald',
  declined: 'rose',
}

export const FEE_WAIVER_ORDER: FeeWaiverStatus[] = [
  'unknown',
  'not_available',
  'automatic',
  'to_request',
  'requested',
  'granted',
  'denied',
]

/** Short enough for a table cell, and readable there without the row's label. */
export const FEE_WAIVER_LABELS: Record<FeeWaiverStatus, string> = {
  unknown: 'Not checked',
  not_available: 'No waiver',
  automatic: 'Auto-waived',
  to_request: 'To request',
  requested: 'Requested',
  granted: 'Granted',
  denied: 'Denied',
}

/** Amber is the one that wants something from me; green means nothing to pay. */
export const FEE_WAIVER_TONES: Record<FeeWaiverStatus, Tone> = {
  unknown: 'slate',
  not_available: 'slate',
  automatic: 'emerald',
  to_request: 'amber',
  requested: 'sky',
  granted: 'emerald',
  denied: 'rose',
}

export const SOP_ORDER: SopStatus[] = [
  'not_started',
  'drafting',
  'feedback',
  'revising',
  'final',
  'uploaded',
  'not_required',
]

export const SOP_LABELS: Record<SopStatus, string> = {
  not_started: 'Not started',
  drafting: 'Drafting',
  feedback: 'Getting feedback',
  revising: 'Revising',
  final: 'Final version',
  uploaded: 'Uploaded',
  not_required: 'Not required',
}

/** Amber is mine to write; sky is waiting on readers; green is in the portal. */
export const SOP_TONES: Record<SopStatus, Tone> = {
  not_started: 'slate',
  drafting: 'amber',
  feedback: 'sky',
  revising: 'amber',
  final: 'indigo',
  uploaded: 'emerald',
  not_required: 'slate',
}

/** A program's SOP status: the one I picked, or not started until I pick one. */
export const sopStatusOf = (p: PlannerProgram): SopStatus =>
  p.sopStatus && SOP_ORDER.includes(p.sopStatus) ? p.sopStatus : 'not_started'

export const ADMISSION_MODEL_LABELS: Record<AdmissionModel, string> = {
  program_based: 'Program-based',
  direct_advisor: 'Direct advisor',
  rotation: 'Rotation',
  committee_based: 'Committee-based',
  coursework_first: 'Coursework-first',
  unknown: 'Unknown',
}

export const FUNDING_LABELS: Record<FundingLevel, string> = {
  fully_funded: 'Fully Funded',
  partial: 'Partial',
  unknown: 'Unknown',
}

/** What the UI shows wherever a researched value is absent (spec §38). */
export const UNKNOWN_LABEL = 'Unknown / Verify'

export const TONE_CLASSES: Record<Tone, string> = {
  slate: 'border-slate-200 bg-slate-50 text-slate-600',
  indigo: 'border-indigo-200 bg-indigo-50 text-indigo-700',
  emerald: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  amber: 'border-amber-200 bg-amber-50 text-amber-800',
  rose: 'border-rose-200 bg-rose-50 text-rose-700',
  sky: 'border-sky-200 bg-sky-50 text-sky-700',
}
