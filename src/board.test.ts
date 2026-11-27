import { describe, expect, it } from 'vitest'
import {
  cloneBoard,
  createBoard,
  cycleToken,
  loadBoard,
  minionCount,
  pushHistory,
  saveBoard,
  teamSizes,
  twoFailsRequired,
  type BoardState,
} from './board'

function memoryStorage(): Storage {
  const map = new Map<string, string>()
  return {
    get length() {
      return map.size
    },
    clear() {
      map.clear()
    },
    getItem(key: string) {
      return map.has(key) ? map.get(key)! : null
    },
    key(index: number) {
      return [...map.keys()][index] ?? null
    },
    removeItem(key: string) {
      map.delete(key)
    },
    setItem(key: string, value: string) {
      map.set(key, String(value))
    },
  }
}

describe('official 5–10 player tableau', () => {
  it('sets quest team sizes', () => {
    expect(teamSizes(5)).toEqual([2, 3, 2, 3, 3])
    expect(teamSizes(6)).toEqual([2, 3, 4, 3, 4])
    expect(teamSizes(7)).toEqual([2, 3, 3, 4, 4])
    expect(teamSizes(8)).toEqual([3, 4, 4, 5, 5])
    expect(teamSizes(9)).toEqual([3, 4, 4, 5, 5])
    expect(teamSizes(10)).toEqual([3, 4, 4, 5, 5])
  })

  it('sets the number of Minions of Mordred', () => {
    expect(minionCount(5)).toBe(2)
    expect(minionCount(6)).toBe(2)
    expect(minionCount(7)).toBe(3)
    expect(minionCount(8)).toBe(3)
    expect(minionCount(9)).toBe(3)
    expect(minionCount(10)).toBe(4)
  })

  it('requires two fails on quest 4 only from 7 players', () => {
    expect(twoFailsRequired(5)).toBe(false)
    expect(twoFailsRequired(6)).toBe(false)
    expect(twoFailsRequired(7)).toBe(true)
    expect(twoFailsRequired(10)).toBe(true)
  })
})

describe('quest tokens', () => {
  it('cycles empty, good, evil, then clear', () => {
    expect(cycleToken(null)).toBe('good')
    expect(cycleToken('good')).toBe('evil')
    expect(cycleToken('evil')).toBe(null)
  })
})

describe('persistence', () => {
  it('saves and restores the board, names, and undo history', () => {
    const storage = memoryStorage()
    const state: BoardState = {
      ...createBoard(8),
      currentQuest: 3,
      vote: 2,
      tokens: ['good', 'evil', null, 'good', null],
      names: ['Ada, Ben', 'Cara', '', 'Dean', 'Eve'],
    }
    const past = pushHistory([], createBoard(8))
    saveBoard(storage, { version: 1, state, past })

    const loaded = loadBoard(storage)
    expect(loaded.state).toEqual(state)
    expect(loaded.past).toHaveLength(1)
    expect(loaded.state.names[0]).toBe('Ada, Ben')
    expect(loaded.state.tokens[1]).toBe('evil')
  })

  it('falls back when saved data is corrupt', () => {
    const storage = memoryStorage()
    storage.setItem('avalon.board.v1', '{not json')
    const loaded = loadBoard(storage)
    expect(loaded.state).toEqual(createBoard())
    expect(loaded.past).toEqual([])
  })

  it('rejects a board that does not match the schema', () => {
    const storage = memoryStorage()
    storage.setItem(
      'avalon.board.v1',
      JSON.stringify({ version: 1, state: { players: 4, tokens: [], names: [] }, past: [] }),
    )
    expect(loadBoard(storage).state.players).toBe(7)
  })

  it('does not share later edits with a cloned snapshot', () => {
    const original = createBoard(10)
    const copy = cloneBoard(original)
    copy.names[2] = 'changed'
    copy.tokens[2] = 'evil'
    expect(original.names[2]).toBe('')
    expect(original.tokens[2]).toBe(null)
  })
})
