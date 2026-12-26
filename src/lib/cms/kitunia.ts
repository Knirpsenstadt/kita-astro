import { getBaselineEvents, normalizeEvents } from './events'
import { readEnv } from './env'
import type { CmsRuntime } from './runtime'
import type { CmsEvent } from './types'

// The kita's calendar in its app. It answers 404 while the Vorstand has not switched
// "Website zeigt Termine aus diesem Kalender" on.
const URL = `${readEnv('KITUNIA_URL') || 'https://knirpsenstadt.kitunia.de'}/api/v1/events`
const TIMEOUT = 2_000
const KEEP = 5 * 60_000
/** After a failure the last list stays, and the next visitor soon tries again. */
const RETRY = 60_000

interface KituniaEvent {
  id: string
  type: string
  title: string
  startDate: string
  endDate: string
  startTime?: string
}

let cached: CmsEvent[] | null = null
let validUntil = 0

/** The Termine from the app, or null while it does not publish any. */
export async function getKituniaEvents(): Promise<CmsEvent[] | null> {
  if (Date.now() < validUntil) {
    return cached
  }
  validUntil = Date.now() + RETRY
  try {
    const response = await fetch(URL, { signal: AbortSignal.timeout(TIMEOUT) })
    if (response.status === 404) {
      cached = null
    } else if (response.ok) {
      const list = (await response.json()) as KituniaEvent[]
      cached = normalizeEvents(list.map((e) => ({
        id: e.id,
        label: e.startTime ? `${e.title}, ${e.startTime} Uhr` : e.title,
        type: e.type.toLowerCase(),
        start: e.startDate,
        end: e.endDate,
      })))
    } else {
      throw new Error(`status ${response.status}`)
    }
    validUntil = Date.now() + KEEP
  } catch (error) {
    console.error('Kitunia calendar not available:', error instanceof Error ? error.message : error)
  }
  return cached
}

/** What the website shows: the calendar of the app, else the list of the CMS. */
export async function getPublicEvents(cms: CmsRuntime): Promise<CmsEvent[]> {
  return (await getKituniaEvents()) ?? cms.events(getBaselineEvents())
}
