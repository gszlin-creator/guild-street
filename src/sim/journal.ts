import { RUN } from '../data/balance'
import { dayIndex } from './time'
import type { GameState, LedgerTag, Recap } from './types'

export function say(
  state: GameState,
  recap: Recap | null,
  text: string,
  tag: LedgerTag,
  opts?: { offlineToo?: boolean; moment?: boolean },
): void {
  const offline = recap?.offline ?? false
  if (!offline || opts?.offlineToo) {
    state.ledger.unshift({
      id: `l${++state.seq}`,
      at: state.timeMs,
      day: dayIndex(state.timeMs),
      text,
      tag,
    })
    if (state.ledger.length > RUN.ledgerCap) state.ledger.length = RUN.ledgerCap
    state.rev++
  }
  if (opts?.moment && recap && recap.moments.length < 6) recap.moments.push(text)
}

export function pushCoped(recap: Recap, text: string): void {
  if (recap.coped.length < 8) recap.coped.push(text)
  else recap.copedExtra++
}
