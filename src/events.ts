import { DateTime } from 'luxon'

// holiday: red date. ours: red ring. relative: bold label. extra: muted label.
export type EventKind = 'holiday' | 'ours' | 'relative' | 'extra'

export interface CalendarEvent {
  kind: EventKind
  label: string
}

export interface Entry {
  day: number
  month: number
  since?: number // the calendar shows how many years have passed since then
  kind: EventKind
  label: string
}

// Order of labels within a day.
const RANK: Record<EventKind, number> = { ours: 0, holiday: 1, relative: 2, extra: 3 }

// "dd.mm label" or "dd.mm.yyyy label"; a dash or colon after the date is fine.
const LINE = /^(\d{1,2})\.(\d{1,2})(?:\.(\d{4}))?\s*[-–—:]?\s*(\S.*)$/

// One date per line; returns the lines it could not read so the page can point at them.
export function parseLines(text: string, kind: EventKind): { entries: Entry[]; invalid: string[] } {
  const entries: Entry[] = []
  const invalid: string[] = []
  for (const line of text.split('\n').map(l => l.trim()).filter(Boolean)) {
    const match = LINE.exec(line)
    // 2000 is a leap year, so 29.02 passes.
    if (!match || !DateTime.local(2000, Number(match[2]), Number(match[1])).isValid) {
      invalid.push(line)
      continue
    }
    const [, day, month, since, label] = match
    entries.push({ day: Number(day), month: Number(month), since: since ? Number(since) : undefined, kind, label })
  }
  return { entries, invalid }
}

// Events of a year keyed by ISO date. Our day outranks a public holiday on the same date.
export function eventsFor(year: number, entries: Entry[]): Map<string, CalendarEvent[]> {
  const byDate = new Map<string, CalendarEvent[]>()
  for (const entry of entries) {
    const date = DateTime.local(year, entry.month, entry.day)
    if (!date.isValid) continue // 29.02 outside leap years
    const years = entry.since ? year - entry.since : 0
    const label = years > 0 ? `${entry.label} · ${years}` : entry.label
    const key = date.toISODate()!
    byDate.set(key, [...(byDate.get(key) ?? []), { kind: entry.kind, label }])
  }
  for (const [key, events] of byDate) {
    const shown = events.some(e => e.kind === 'ours') ? events.filter(e => e.kind !== 'holiday') : events
    byDate.set(key, shown.sort((a, b) => RANK[a.kind] - RANK[b.kind]))
  }
  return byDate
}
