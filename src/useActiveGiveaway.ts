import { useEffect, useState } from 'react'
import { collection, getDocs, query, where, Timestamp } from 'firebase/firestore'
import { db } from './firebase'

export type ActiveGiveaway = {
  id: string
  name: string
  start: Date
  ende: Date
}

export type GiveawayState =
  | { kind: 'loading' }
  | { kind: 'none' }
  | { kind: 'error' }
  | { kind: 'ok'; giveaway: ActiveGiveaway }

export function useActiveGiveaway(): GiveawayState {
  const [state, setState] = useState<GiveawayState>({ kind: 'loading' })

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const q = query(collection(db, 'giveaways'), where('status', '==', 'aktiv'))
        const snap = await getDocs(q)
        if (cancelled) return
        const d = snap.docs[0]
        if (!d) return setState({ kind: 'none' })
        const x = d.data() as Record<string, unknown>
        const start = x.start instanceof Timestamp ? x.start.toDate() : null
        const ende = x.ende instanceof Timestamp ? x.ende.toDate() : null
        if (!start || !ende) return setState({ kind: 'none' })
        setState({
          kind: 'ok',
          giveaway: { id: d.id, name: String(x.name ?? ''), start, ende },
        })
      } catch (err) {
        console.error('Gewinnspiel laden fehlgeschlagen:', err)
        if (!cancelled) setState({ kind: 'error' })
      }
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [])

  return state
}