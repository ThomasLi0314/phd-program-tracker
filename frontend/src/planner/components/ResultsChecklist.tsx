// The application-results checklist: every program I'm applying to, one row
// each, ticked off from submission to the school's answer — the tracker
// sheet applicants keep, with the counts on top ("3 offers, 1 waitlist, 2
// rejections, 5 still waiting") doubling as filters.
//
// It is also where results get recorded: a circle ticks Submitted or
// Interview, the Decision menu takes the answer, and each step's date is
// stamped on its own (lib/milestones) and can be corrected by clicking it.

import { useMemo, useState } from 'react'
import { navigate } from '../../lib/hashRoute'
import type { ApplicationStatus, Milestones, PlannerProgram, PlannerState } from '../types'
import type { ReferencePool } from '../lib/useReferencePool'
import type { PlannerApi } from '../lib/usePlanner'
import { resolveProgram } from '../lib/referenceBridge'
import { resolveDeadline } from '../lib/deadlines'
import { NO_DATE_LABEL } from '../../lib/deadlineFormat'
import { LETTER_LABELS, TONE_CLASSES, type Tone } from '../lib/labels'
import { letterSummary, lettersOf } from '../lib/letters'
import { isDecided, isSubmitted } from '../lib/milestones'

/** Where an application stands, as the checklist counts it. */
type Stage = 'todo' | 'awaiting' | 'interview' | 'offer' | 'waitlisted' | 'rejected' | 'withdrawn'

const STAGES: { key: Stage; label: string; tone: Tone; bar: string }[] = [
  { key: 'todo', label: 'Not submitted', tone: 'slate', bar: 'bg-slate-300' },
  { key: 'awaiting', label: 'Awaiting decision', tone: 'sky', bar: 'bg-sky-400' },
  { key: 'interview', label: 'Interview', tone: 'indigo', bar: 'bg-indigo-500' },
  { key: 'offer', label: 'Offer', tone: 'emerald', bar: 'bg-emerald-500' },
  { key: 'waitlisted', label: 'Waitlisted', tone: 'amber', bar: 'bg-amber-400' },
  { key: 'rejected', label: 'Rejected', tone: 'rose', bar: 'bg-rose-400' },
  { key: 'withdrawn', label: 'Withdrawn', tone: 'slate', bar: 'bg-slate-200' },
]

function stageOf(p: PlannerProgram): Stage {
  switch (p.status) {
    case 'submitted':
      return 'awaiting'
    case 'interview':
    case 'offer':
    case 'waitlisted':
    case 'rejected':
    case 'withdrawn':
      return p.status
    default:
      return 'todo'
  }
}

/** The Decision menu: no answer yet, or the answer. */
type Decision = 'awaiting' | 'offer' | 'waitlisted' | 'rejected' | 'withdrawn'
const DECISIONS: { key: Decision; label: string; tone: Tone }[] = [
  { key: 'awaiting', label: 'Awaiting', tone: 'sky' },
  { key: 'offer', label: 'Offer', tone: 'emerald' },
  { key: 'waitlisted', label: 'Waitlisted', tone: 'amber' },
  { key: 'rejected', label: 'Rejected', tone: 'rose' },
  { key: 'withdrawn', label: 'Withdrawn', tone: 'slate' },
]

function Check({ tone, title, onClick }: { tone: 'emerald' | 'indigo'; title: string; onClick?: () => void }) {
  const look = tone === 'emerald' ? 'bg-emerald-500' : 'bg-indigo-500'
  const mark = (
    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 6.2 5 8.5l4.5-5" />
    </svg>
  )
  return onClick ? (
    <button
      onClick={onClick}
      title={title}
      className={`flex h-[18px] w-[18px] items-center justify-center rounded-full text-white ${look} hover:opacity-80`}
    >
      {mark}
    </button>
  ) : (
    <span title={title} className={`flex h-[18px] w-[18px] items-center justify-center rounded-full text-white ${look}`}>
      {mark}
    </span>
  )
}

function Open({ title, onClick, disabled }: { title: string; onClick?: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={title}
      className="block h-[18px] w-[18px] rounded-full border-2 border-slate-300 hover:border-indigo-400 hover:bg-indigo-50 disabled:border-slate-200 disabled:hover:bg-transparent"
    />
  )
}

/** A milestone's date: click to correct it or fill it in. */
function DateStamp({ value, onChange }: { value?: string; onChange: (next: string | undefined) => void }) {
  const [editing, setEditing] = useState(false)
  if (editing)
    return (
      <input
        type="date"
        autoFocus
        defaultValue={value ?? ''}
        onBlur={(e) => {
          onChange(e.target.value || undefined)
          setEditing(false)
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.currentTarget.blur()
          if (e.key === 'Escape') setEditing(false)
        }}
        className="w-[7.4rem] rounded border border-indigo-300 px-1 py-px text-[10.5px] tabular-nums focus:outline-none"
      />
    )
  return (
    <button
      onClick={() => setEditing(true)}
      title={value ? 'Change the date' : 'Add the date'}
      className={`text-[10.5px] tabular-nums hover:text-indigo-600 hover:underline ${
        value ? 'text-slate-400' : 'text-slate-300 opacity-0 group-hover:opacity-100 focus:opacity-100'
      }`}
    >
      {value ?? 'add date'}
    </button>
  )
}

export function ResultsChecklist({
  state,
  pool,
  planner,
}: {
  state: PlannerState
  pool: ReferencePool
  planner: PlannerApi
}) {
  const [filter, setFilter] = useState<Stage | null>(null)

  const rows = useMemo(
    () =>
      state.programs
        .filter((p) => p.interest !== 'drop')
        .map((p) => {
          const d = resolveDeadline(p.admissions.deadline, resolveProgram(p, pool.byId)?.requirements.deadline)
          return {
            p,
            stage: stageOf(p),
            deadline: d.kind === 'dated' ? d.iso : null,
            deadlineNote: d.kind === 'dated' ? '' : NO_DATE_LABEL[d.kind],
            letters: letterSummary(p),
          }
        })
        .sort(
          (a, b) =>
            (a.deadline ?? '9999').localeCompare(b.deadline ?? '9999') || a.p.university.localeCompare(b.p.university),
        ),
    [state.programs, pool.byId],
  )

  const counts = useMemo(() => {
    const c = Object.fromEntries(STAGES.map((s) => [s.key, 0])) as Record<Stage, number>
    for (const r of rows) c[r.stage]++
    return c
  }, [rows])

  if (rows.length === 0) return null

  const total = rows.length
  // Measured against the programs still being applied to, as the Dashboard's
  // tile and Deadlines card are; withdrawn ones keep their row and chip.
  const active = total - counts.withdrawn
  const sent = rows.filter((r) => isSubmitted(r.p.status)).length
  const answered = counts.offer + counts.waitlisted + counts.rejected
  const shown = filter ? rows.filter((r) => r.stage === filter) : rows

  const setStatus = (p: PlannerProgram, status: ApplicationStatus) => planner.updateProgram(p.id, { status })
  const setDate = (p: PlannerProgram, key: keyof Milestones, value: string | undefined) =>
    planner.updateProgram(p.id, { milestones: { ...p.milestones, [key]: value } })

  const decide = (p: PlannerProgram, d: Decision) =>
    setStatus(p, d === 'awaiting' ? (p.milestones?.interview ? 'interview' : 'submitted') : d)

  const lettersTitle = (p: PlannerProgram) => {
    const names = new Map(state.recommenders.map((r) => [r.id, r.name || 'Unnamed writer']))
    return lettersOf(p)
      .map((l) => `${names.get(l.recommenderId) ?? 'Unknown writer'}: ${LETTER_LABELS[l.status]}`)
      .join('\n')
  }

  const th = 'px-2 py-1.5 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-400'

  return (
    <section className="mt-3 rounded-lg border border-slate-200 bg-white p-3.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Application results</h2>
        <p className="text-[11.5px] text-slate-500">
          <b className="font-semibold text-slate-700">{sent}</b> of {active} submitted ·{' '}
          <b className="font-semibold text-slate-700">{answered}</b> answer{answered === 1 ? '' : 's'} so far
          {counts.offer > 0 && (
            <>
              {' '}
              · <b className="font-semibold text-emerald-700">{counts.offer}</b> offer{counts.offer === 1 ? '' : 's'}
            </>
          )}
        </p>
      </div>

      {/* Where the whole season stands, one segment per stage. */}
      <div className="mt-2.5 flex h-2 overflow-hidden rounded-full bg-slate-100">
        {STAGES.map((s) =>
          counts[s.key] > 0 ? (
            <span
              key={s.key}
              title={`${s.label}: ${counts[s.key]}`}
              className={`${s.bar} border-r border-white last:border-r-0`}
              style={{ width: `${(counts[s.key] / total) * 100}%` }}
            />
          ) : null,
        )}
      </div>

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        <button
          onClick={() => setFilter(null)}
          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
            filter === null ? 'border-slate-700 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400'
          }`}
        >
          All <span className="tabular-nums opacity-70">{total}</span>
        </button>
        {STAGES.filter((s) => s.key !== 'withdrawn' || counts.withdrawn > 0).map((s) => (
          <button
            key={s.key}
            onClick={() => setFilter(filter === s.key ? null : s.key)}
            disabled={counts[s.key] === 0}
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium disabled:opacity-40 ${
              filter === s.key ? `${TONE_CLASSES[s.tone]} ring-2 ring-offset-1 ring-indigo-300` : TONE_CLASSES[s.tone]
            }`}
          >
            {s.label} <span className="tabular-nums opacity-70">{counts[s.key]}</span>
          </button>
        ))}
      </div>

      <div className="mt-2.5 overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse">
          <thead>
            <tr className="border-b border-slate-200">
              <th className={th}>Program</th>
              <th className={th}>Deadline</th>
              <th className={`${th} text-center`}>Submitted</th>
              <th className={`${th} text-center`}>Letters</th>
              <th className={`${th} text-center`}>Interview</th>
              <th className={th}>Decision</th>
            </tr>
          </thead>
          <tbody>
            {shown.map(({ p, stage, deadline, deadlineNote, letters }) => {
              const m = p.milestones ?? {}
              const out = isSubmitted(p.status) || (p.status === 'withdrawn' && !!m.submitted)
              const decision: Decision | null = isDecided(p.status) || p.status === 'withdrawn' ? (p.status as Decision) : out ? 'awaiting' : null
              const dTone = DECISIONS.find((d) => d.key === decision)?.tone ?? 'slate'
              return (
                <tr key={p.id} className="group border-b border-slate-100 last:border-b-0 hover:bg-slate-50/70">
                  <td className="max-w-[20rem] px-2 py-1.5">
                    <button onClick={() => navigate(`/planner/programs/${p.id}`)} className="block w-full min-w-0 text-left" title={`${p.university} — ${p.programName}`}>
                      <span className={`block truncate text-[12.5px] font-medium leading-tight hover:text-indigo-700 hover:underline ${stage === 'withdrawn' ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                        {p.university}
                      </span>
                      <span className="block truncate text-[11px] leading-tight text-slate-400">{p.programName}</span>
                    </button>
                  </td>
                  <td className="whitespace-nowrap px-2 py-1.5 text-[11.5px] tabular-nums text-slate-600">
                    {deadline ?? <span className="italic text-amber-700">{deadlineNote}</span>}
                  </td>

                  {/* Submitted */}
                  <td className="px-2 py-1.5">
                    <div className="flex flex-col items-center gap-0.5">
                      {out ? (
                        <Check
                          tone="emerald"
                          title={p.status === 'submitted' ? 'Submitted — click to mark it not submitted' : 'Submitted'}
                          onClick={p.status === 'submitted' ? () => setStatus(p, 'preparing') : undefined}
                        />
                      ) : p.status === 'fee_unpaid' ? (
                        <button
                          onClick={() => setStatus(p, 'submitted')}
                          title="Applied, but the fee isn’t paid — click once it is"
                          className="h-[18px] w-[18px] rounded-full border-2 border-amber-500 hover:opacity-80"
                          style={{ background: 'linear-gradient(90deg, rgb(245 158 11) 50%, transparent 50%)' }}
                        />
                      ) : (
                        <Open title="Mark submitted" onClick={() => setStatus(p, 'submitted')} disabled={stage === 'withdrawn'} />
                      )}
                      {out ? (
                        <DateStamp value={m.submitted} onChange={(v) => setDate(p, 'submitted', v)} />
                      ) : p.status === 'fee_unpaid' ? (
                        <span className="text-[10px] font-medium text-amber-700">fee unpaid</span>
                      ) : null}
                    </div>
                  </td>

                  {/* Letters */}
                  <td className="px-2 py-1.5 text-center" title={lettersTitle(p) || undefined}>
                    {letters.target > 0 ? (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-1.5 py-px text-[11px] font-medium tabular-nums ${
                          letters.complete ? 'bg-emerald-50 text-emerald-700' : letters.received > 0 ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {letters.complete && '✓ '}
                        {letters.received}/{letters.target}
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-300">—</span>
                    )}
                  </td>

                  {/* Interview */}
                  <td className="px-2 py-1.5">
                    <div className="flex flex-col items-center gap-0.5">
                      {p.status === 'interview' || m.interview ? (
                        <>
                          <Check
                            tone="indigo"
                            title={p.status === 'interview' ? 'Interviewed — click to undo' : 'Interviewed'}
                            onClick={p.status === 'interview' ? () => setStatus(p, 'submitted') : undefined}
                          />
                          <DateStamp value={m.interview} onChange={(v) => setDate(p, 'interview', v)} />
                        </>
                      ) : p.status === 'submitted' ? (
                        <Open title="Mark that they invited you to interview" onClick={() => setStatus(p, 'interview')} />
                      ) : out ? (
                        <span className="text-[11px] text-slate-300">—</span>
                      ) : (
                        <Open title="Submit first" disabled />
                      )}
                    </div>
                  </td>

                  {/* Decision */}
                  <td className="px-2 py-1.5">
                    {decision ? (
                      <div className="flex flex-col items-start gap-0.5">
                        <select
                          value={decision}
                          onChange={(e) => decide(p, e.target.value as Decision)}
                          className={`rounded-full border px-2 py-px text-[11px] font-medium focus:outline-none focus:ring-1 focus:ring-indigo-300 ${TONE_CLASSES[dTone]}`}
                        >
                          {DECISIONS.map((d) => (
                            <option key={d.key} value={d.key}>
                              {d.label}
                            </option>
                          ))}
                        </select>
                        {isDecided(p.status) && <DateStamp value={m.decision} onChange={(v) => setDate(p, 'decision', v)} />}
                      </div>
                    ) : (
                      <span className="text-[11px] text-slate-300">—</span>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
