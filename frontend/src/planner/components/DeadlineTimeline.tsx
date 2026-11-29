// The Dashboard's Deadlines card, as a timeline: one stop per date, the
// programs due that day under it, each marked with where it stands — sent,
// sent but the fee unpaid, or still to do. Several programs often share a date
// (half a season closes on Dec 1), so a date is written once, not six times.
//
// A deadline that passed is only alarming if the application didn't go out:
// passed dates whose programs were all submitted are tucked away until the
// card is expanded, and never shown in red.

import { navigate } from '../../lib/hashRoute'
import type { PlannerProgram } from '../types'
import type { ParsedDeadline } from '../lib/deadlines'
import { relativeDeadline } from '../lib/deadlines'
import { APPLICATION_LABELS, APPLICATION_TONES, TONE_CLASSES, UNKNOWN_LABEL } from '../lib/labels'
import { isSubmitted } from '../lib/milestones'

export interface DeadlineRow {
  program: PlannerProgram
  parsed: ParsedDeadline
  days: number
  submitted: boolean
}

export interface UndatedRow {
  program: PlannerProgram
  parsed: ParsedDeadline
}

export interface DeadlineSets {
  overdue: DeadlineRow[]
  upcoming: DeadlineRow[]
  rolling: UndatedRow[]
  paused: UndatedRow[]
  unknown: UndatedRow[]
}

/** About how many programs the card shows before it is expanded (whole dates only). */
const PREVIEW = 8

const WEEKDAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
function weekday(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return WEEKDAY[new Date(y, m - 1, d).getDay()]
}

/** Not being applied to any more, so off the timeline. */
const outOfPlay = (p: PlannerProgram) => p.interest === 'drop' || p.status === 'withdrawn'

type Stage = 'done' | 'fee' | 'todo'
const stageOf = (p: PlannerProgram): Stage => (isSubmitted(p.status) ? 'done' : p.status === 'fee_unpaid' ? 'fee' : 'todo')

/** ✓ sent · ◐ sent, fee unpaid · ○ to do (red once its date has passed). */
export function StageMark({ stage, late = false }: { stage: Stage; late?: boolean }) {
  if (stage === 'done')
    return (
      <span className="mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white" aria-label="Submitted">
        <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 6.2 5 8.5l4.5-5" />
        </svg>
      </span>
    )
  if (stage === 'fee')
    return (
      <span
        className="mt-px h-4 w-4 shrink-0 rounded-full border-2 border-amber-500"
        style={{ background: 'linear-gradient(90deg, rgb(245 158 11) 50%, transparent 50%)' }}
        aria-label="Applied, fee unpaid"
      />
    )
  return (
    <span
      className={`mt-px h-4 w-4 shrink-0 rounded-full border-2 ${late ? 'border-rose-400' : 'border-slate-300'}`}
      aria-label="Not submitted"
    />
  )
}

function ProgramLine({ p, late }: { p: PlannerProgram; late: boolean }) {
  const stage = stageOf(p)
  return (
    <li className="flex items-start gap-2">
      <StageMark stage={stage} late={late && stage === 'todo'} />
      <button
        onClick={() => navigate(`/planner/programs/${p.id}`)}
        title={`${p.university} — ${p.programName}`}
        className="group min-w-0 flex-1 text-left"
      >
        <span
          className={`block truncate text-[12.5px] font-medium leading-tight group-hover:text-indigo-700 group-hover:underline ${
            stage === 'done' ? 'text-slate-500' : 'text-slate-800'
          }`}
        >
          {p.university}
        </span>
        <span className="block truncate text-[11.5px] leading-tight text-slate-400">{p.programName}</span>
      </button>
      {stage === 'done' && (
        <span
          className={`shrink-0 rounded-full border px-1.5 py-px text-[10px] font-medium ${TONE_CLASSES[APPLICATION_TONES[p.status]]}`}
        >
          {APPLICATION_LABELS[p.status]}
        </span>
      )}
      {stage === 'fee' && (
        <span className={`shrink-0 rounded-full border px-1.5 py-px text-[10px] font-medium ${TONE_CLASSES.amber}`}>Fee unpaid</span>
      )}
    </li>
  )
}

interface DateGroup {
  iso: string
  days: number
  rows: DeadlineRow[]
}

function DateStop({ g }: { g: DateGroup }) {
  const passed = g.days < 0
  const open = g.rows.filter((r) => stageOf(r.program) !== 'done').length
  const allIn = open === 0
  const dot = allIn
    ? 'bg-emerald-500'
    : passed || g.days <= 14
      ? 'bg-rose-500'
      : g.days <= 30
        ? 'bg-amber-500'
        : 'bg-slate-300'
  const pill = allIn
    ? 'bg-emerald-50 text-emerald-700'
    : passed || g.days <= 14
      ? 'bg-rose-50 text-rose-700'
      : g.days <= 30
        ? 'bg-amber-50 text-amber-700'
        : 'bg-slate-100 text-slate-500'
  const yearInferred = g.rows.some((r) => r.parsed.yearInferred)
  return (
    <li className="relative pb-3 pl-4 last:pb-0">
      <span className={`absolute -left-[5px] top-[5px] h-2.5 w-2.5 rounded-full ring-2 ring-white ${dot}`} />
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[12px] font-semibold tabular-nums text-slate-800">
          {g.iso}
          <span className="ml-1.5 font-normal text-slate-400">{weekday(g.iso)}</span>
          {yearInferred && (
            <span className="text-amber-600" title="The page gave no year — inferred as the next occurrence.">
              {' '}
              *
            </span>
          )}
        </span>
        <span className={`shrink-0 rounded-full px-1.5 py-px text-[10.5px] font-medium tabular-nums ${pill}`}>
          {allIn
            ? passed
              ? 'all submitted'
              : `all submitted · ${relativeDeadline(g.iso)}`
            : passed
              ? `passed ${relativeDeadline(g.iso)} · ${open} not submitted`
              : relativeDeadline(g.iso)}
        </span>
      </div>
      <ul className="mt-1.5 space-y-1.5">
        {g.rows.map((r) => (
          <ProgramLine key={r.program.id} p={r.program} late={passed} />
        ))}
      </ul>
    </li>
  )
}

function groupByDate(rows: DeadlineRow[]): DateGroup[] {
  const by = new Map<string, DeadlineRow[]>()
  for (const r of rows) {
    const iso = r.parsed.iso!
    by.set(iso, [...(by.get(iso) ?? []), r])
  }
  return [...by]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([iso, rs]) => ({
      iso,
      days: rs[0].days,
      // Still to do first; within each, by university.
      rows: rs.sort(
        (a, b) =>
          Number(stageOf(a.program) === 'done') - Number(stageOf(b.program) === 'done') ||
          a.program.university.localeCompare(b.program.university),
      ),
    }))
}

export function DeadlineTimeline({
  sets,
  expanded,
  onToggle,
}: {
  sets: DeadlineSets
  expanded: boolean
  onToggle: (next: boolean) => void
}) {
  const live = (rs: DeadlineRow[]) => rs.filter((r) => !outOfPlay(r.program))
  const liveU = (rs: UndatedRow[]) => rs.filter((r) => !outOfPlay(r.program))
  const all = groupByDate([...live(sets.overdue), ...live(sets.upcoming)])
  const rolling = liveU(sets.rolling)
  const paused = liveU(sets.paused)
  const unknown = liveU(sets.unknown)

  const inPlay = [...all.flatMap((g) => g.rows), ...rolling, ...paused, ...unknown].map((r) => r.program)
  const total = inPlay.length
  const done = inPlay.filter((p) => stageOf(p) === 'done').length
  const fee = inPlay.filter((p) => stageOf(p) === 'fee').length

  // Collapsed: passed dates only where something didn't go out, then the next
  // dates, whole, until about PREVIEW programs are on the card.
  const shown: DateGroup[] = []
  if (expanded) shown.push(...all)
  else {
    let n = 0
    for (const g of all) {
      if (g.days < 0 && g.rows.every((r) => stageOf(r.program) === 'done')) continue
      if (g.days >= 0 && n >= PREVIEW) break
      shown.push(g)
      n += g.rows.length
    }
  }
  const hiddenDates = all.filter((g) => !shown.includes(g))
  const hiddenPrograms = hiddenDates.reduce((n, g) => n + g.rows.length, 0)
  const undatedCount = rolling.length + paused.length + unknown.length

  const undatedGroup = (label: string, rows: UndatedRow[]) =>
    rows.length > 0 && (
      <div className="mt-2">
        <div className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">{label}</div>
        <ul className="space-y-1.5">
          {rows.map((o) => (
            <ProgramLine key={o.program.id} p={o.program} late={false} />
          ))}
        </ul>
      </div>
    )

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-3.5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Deadlines</h2>
        <div className="flex items-center gap-3">
          {total > 0 && (
            <div className="flex items-center gap-2" title={`${done} submitted${fee ? `, ${fee} applied with the fee unpaid` : ''}, of ${total}`}>
              <span className="text-[11px] tabular-nums text-slate-500">
                <b className="font-semibold text-emerald-700">{done}</b> / {total} submitted
              </span>
              <span className="flex h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                <span className="bg-emerald-500" style={{ width: `${(done / total) * 100}%` }} />
                <span className="bg-amber-400" style={{ width: `${(fee / total) * 100}%` }} />
              </span>
            </div>
          )}
          {(hiddenPrograms > 0 || undatedCount > 0 || expanded) && (
            <button onClick={() => onToggle(!expanded)} aria-expanded={expanded} className="text-[11px] text-indigo-600 hover:underline">
              {expanded ? 'Show fewer' : `Show all ${total}`}
            </button>
          )}
        </div>
      </div>

      {all.length === 0 ? (
        <p className="text-[12px] text-slate-400">
          No program has a usable date yet — they stay {UNKNOWN_LABEL} until you fill one in.
        </p>
      ) : (
        <ol className="relative ml-1.5 border-l border-slate-200">
          {shown.map((g) => (
            <DateStop key={g.iso} g={g} />
          ))}
        </ol>
      )}

      {!expanded && hiddenPrograms > 0 && (
        <button onClick={() => onToggle(true)} className="mt-2 text-[10.5px] text-slate-400 hover:text-indigo-700 hover:underline">
          + {hiddenPrograms} more on {hiddenDates.length} other date{hiddenDates.length === 1 ? '' : 's'}
        </button>
      )}

      {/* No date to put them on the timeline: listed under what they are once
          expanded, a count at a glance otherwise. */}
      {undatedCount > 0 &&
        (expanded ? (
          <div className="mt-2 border-t border-slate-100 pt-1">
            {undatedGroup('Rolling', rolling)}
            {undatedGroup('Paused', paused)}
            {undatedGroup('No usable date', unknown)}
          </div>
        ) : (
          <button
            onClick={() => onToggle(true)}
            className="mt-2 block w-full border-t border-slate-100 pt-1.5 text-left text-[10.5px] leading-relaxed text-slate-400 hover:text-indigo-700"
          >
            {[
              rolling.length > 0 && `${rolling.length} rolling`,
              paused.length > 0 && `${paused.length} paused`,
              unknown.length > 0 && `${unknown.length} with no usable date`,
            ]
              .filter(Boolean)
              .join(' · ')}
          </button>
        ))}
    </section>
  )
}
