export type QuirkId =
  | 'ratwise'
  | 'packrat'
  | 'lockear'
  | 'kinguard'
  | 'brightkettle'
  | 'shinyeye'
  | 'crownbitter'
  | 'doorfirst'

export interface QuirkDef {
  id: QuirkId
  name: string
  text: string
}

export const QUIRKS: Record<QuirkId, QuirkDef> = {
  ratwise: { id: 'ratwise', name: 'Rat-wise', text: 'Reads vermin the way others read weather. A little more loot in the Cellars.' },
  packrat: { id: 'packrat', name: 'Pack-rat', text: 'Pockets an extra trinket, and sometimes the trap it sat on.' },
  lockear: { id: 'lockear', name: 'Lock-ear', text: 'Hears mechanisms in the walls. Fewer nasty surprises, a slower step.' },
  kinguard: { id: 'kinguard', name: 'Kin-guard', text: 'Steps in front of a friend without making a speech about it.' },
  brightkettle: { id: 'brightkettle', name: 'Bright kettle', text: 'Keeps the party talking. Morale sags more slowly.' },
  shinyeye: { id: 'shinyeye', name: 'Shiny-eye', text: 'Notices glints. Sometimes wanders toward them.' },
  crownbitter: { id: 'crownbitter', name: 'Crown-bitter', text: 'Has seen the thing in the crown, and does not joke about it.' },
  doorfirst: { id: 'doorfirst', name: 'Door-first', text: 'Is through the doorway before the plan is finished.' },
}

export type InjuryId = 'limp' | 'cough' | 'grip' | 'ear'

export interface InjuryDef {
  id: InjuryId
  name: string
  text: string
  strike: number
  grit: number
}

export const INJURIES: Record<InjuryId, InjuryDef> = {
  limp: { id: 'limp', name: 'Limping', text: 'The wet stairs took a knee. The march home takes longer.', strike: 0, grit: -1 },
  cough: { id: 'cough', name: 'Damp cough', text: 'The lungs remember the cellars.', strike: 0, grit: -2 },
  grip: { id: 'grip', name: 'Shaky grip', text: 'A bite through the glove. The blade sits a little wrong.', strike: -1, grit: 0 },
  ear: { id: 'ear', name: 'Torn ear', text: 'It healed crooked. They hear rats early, and bells late.', strike: -1, grit: 0 },
}

export const INJURY_IDS = Object.keys(INJURIES) as InjuryId[]
