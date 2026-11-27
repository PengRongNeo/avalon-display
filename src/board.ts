export type PlayerCount = 5 | 6 | 7 | 8 | 9 | 10
export type Token = 'good' | 'evil' | null
export type VoteMark = 1 | 2 | 3 | 4 | 5 | null

export interface BoardState {
  players: PlayerCount
  currentQuest: number
  vote: VoteMark
  tokens: Token[]
  names: string[]
}

export interface PersistedBoard {
  version: 1
  state: BoardState
  past: BoardState[]
}

const STORAGE_KEY = 'avalon.board.v1'
const QUEST_COUNT = 5
const HISTORY_LIMIT = 40

const TEAM_SIZES: Record<PlayerCount, readonly number[]> = {
  5: [2, 3, 2, 3, 3],
  6: [2, 3, 4, 3, 4],
  7: [2, 3, 3, 4, 4],
  8: [3, 4, 4, 5, 5],
  9: [3, 4, 4, 5, 5],
  10: [3, 4, 4, 5, 5],
}

/** Players serving Mordred, from the official tableau. */
const MINIONS: Record<PlayerCount, number> = {
  5: 2,
  6: 2,
  7: 3,
  8: 3,
  9: 3,
  10: 4,
}

export function teamSizes(players: PlayerCount): readonly number[] {
  return TEAM_SIZES[players]
}

export function minionCount(players: PlayerCount): number {
  return MINIONS[players]
}

/** Quest 4 needs two Fail cards only at 7 or more players. */
export function twoFailsRequired(players: PlayerCount): boolean {
  return players >= 7
}

export function cycleToken(token: Token): Token {
  if (token === null) return 'good'
  if (token === 'good') return 'evil'
  return null
}

export function createBoard(players: PlayerCount = 7): BoardState {
  return {
    players,
    currentQuest: 0,
    vote: null,
    tokens: Array.from({ length: QUEST_COUNT }, () => null),
    names: Array.from({ length: QUEST_COUNT }, () => ''),
  }
}

export function cloneBoard(state: BoardState): BoardState {
  return {
    players: state.players,
    currentQuest: state.currentQuest,
    vote: state.vote,
    tokens: [...state.tokens],
    names: [...state.names],
  }
}

function isPlayerCount(value: unknown): value is PlayerCount {
  return value === 5 || value === 6 || value === 7 || value === 8 || value === 9 || value === 10
}

function isToken(value: unknown): value is Token {
  return value === null || value === 'good' || value === 'evil'
}

function isVote(value: unknown): value is VoteMark {
  return value === null || value === 1 || value === 2 || value === 3 || value === 4 || value === 5
}

export function parseBoardState(value: unknown): BoardState | null {
  if (!value || typeof value !== 'object') return null
  const record = value as Record<string, unknown>
  if (!isPlayerCount(record.players)) return null
  if (typeof record.currentQuest !== 'number' || !Number.isInteger(record.currentQuest)) return null
  if (record.currentQuest < 0 || record.currentQuest >= QUEST_COUNT) return null
  if (!isVote(record.vote)) return null
  if (!Array.isArray(record.tokens) || record.tokens.length !== QUEST_COUNT) return null
  if (!record.tokens.every(isToken)) return null
  if (!Array.isArray(record.names) || record.names.length !== QUEST_COUNT) return null
  if (!record.names.every((name) => typeof name === 'string')) return null

  return {
    players: record.players,
    currentQuest: record.currentQuest,
    vote: record.vote,
    tokens: record.tokens.map((token) => token as Token),
    names: record.names.map((name) => (name as string).slice(0, 160)),
  }
}

export function loadBoard(storage: Storage): PersistedBoard {
  try {
    const raw = storage.getItem(STORAGE_KEY)
    if (!raw) return { version: 1, state: createBoard(), past: [] }
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return { version: 1, state: createBoard(), past: [] }
    const record = parsed as Record<string, unknown>
    const state = parseBoardState(record.state)
    if (record.version !== 1 || !state) return { version: 1, state: createBoard(), past: [] }
    const past = Array.isArray(record.past)
      ? record.past.map(parseBoardState).filter((entry): entry is BoardState => entry !== null).slice(-HISTORY_LIMIT)
      : []
    return { version: 1, state, past }
  } catch {
    return { version: 1, state: createBoard(), past: [] }
  }
}

export function saveBoard(storage: Storage, data: PersistedBoard): void {
  const payload: PersistedBoard = {
    version: 1,
    state: cloneBoard(data.state),
    past: data.past.slice(-HISTORY_LIMIT).map(cloneBoard),
  }
  storage.setItem(STORAGE_KEY, JSON.stringify(payload))
}

export function pushHistory(past: BoardState[], current: BoardState): BoardState[] {
  return [...past, cloneBoard(current)].slice(-HISTORY_LIMIT)
}
