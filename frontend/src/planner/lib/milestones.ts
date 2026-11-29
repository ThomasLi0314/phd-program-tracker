// The days an application reached each stage — submitted, interview, decision
// — kept by watching its status change, so the results checklist can say
// "submitted 2026-11-28, offer 2027-02-14" without my typing either date.
//
// A stamp is the day the status first reached that stage. Moving the status
// back takes away the stamps of the stages it no longer counts as reaching
// (an application put back to Preparing was never really submitted), and
// Withdrawn leaves them all alone: withdrawing doesn't undo having applied.

import type { ApplicationStatus, Milestones, PlannerProgram } from '../types'
import { DECISION_STATUSES, SUBMITTED_STATUSES } from './labels'

/** Today on this computer's calendar, YYYY-MM-DD. */
export function todayIso(now = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

export const isSubmitted = (s: ApplicationStatus) => SUBMITTED_STATUSES.includes(s)
export const isDecided = (s: ApplicationStatus) => DECISION_STATUSES.includes(s)

/** `next` with its milestones brought in line with a status change from `prev`. */
export function stampMilestones(prev: PlannerProgram, next: PlannerProgram, today = todayIso()): PlannerProgram {
  if (prev.status === next.status || next.status === 'withdrawn') return next
  const m: Milestones = { ...(next.milestones ?? {}) }
  const s = next.status
  if (isSubmitted(s)) m.submitted ??= today
  else {
    delete m.submitted
    delete m.interview
  }
  if (s === 'interview') m.interview ??= today
  else if (s === 'submitted') delete m.interview
  // A new answer is a new day: waitlisted in March, offer in April.
  if (isDecided(s)) m.decision = today
  else delete m.decision
  const kept = Object.fromEntries(Object.entries(m).filter(([, v]) => typeof v === 'string' && v)) as Milestones
  const { milestones: _drop, ...rest } = next
  void _drop
  return Object.keys(kept).length ? { ...rest, milestones: kept } : rest
}
