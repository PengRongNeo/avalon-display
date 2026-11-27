<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import Landscape from './components/Landscape.vue'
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
  type PlayerCount,
  type VoteMark,
} from './board'

const PLAYER_COUNTS: PlayerCount[] = [5, 6, 7, 8, 9, 10]
const ROMAN = ['I', 'II', 'III', 'IV', 'V']

const saved = loadBoard(localStorage)
const state = ref<BoardState>(saved.state)
const past = ref<BoardState[]>(saved.past)
const armedReset = ref(false)
const fullscreen = ref(Boolean(document.fullscreenElement))
const status = ref('Avalon board ready.')
let nameBaseline: BoardState | null = null

const sizes = computed(() => teamSizes(state.value.players))
const minions = computed(() => minionCount(state.value.players))
const twoFails = computed(() => twoFailsRequired(state.value.players))

watch(
  [state, past],
  () => {
    saveBoard(localStorage, { version: 1, state: state.value, past: past.value })
  },
  { deep: true },
)

function commit(next: BoardState, announcement: string) {
  nameBaseline = null
  armedReset.value = false
  past.value = pushHistory(past.value, state.value)
  state.value = next
  status.value = announcement
}

function setPlayers(count: PlayerCount) {
  if (count === state.value.players) return
  commit(
    { ...state.value, players: count },
    `${count} players. Team sizes ${teamSizes(count).join(', ')}. ${minionCount(count)} Minions of Mordred.`,
  )
}

function setCurrentQuest(index: number) {
  if (index === state.value.currentQuest) return
  commit({ ...state.value, currentQuest: index }, `Quest marker moved to quest ${index + 1}.`)
}

function cycleQuest(index: number) {
  const tokens = [...state.value.tokens]
  const next = cycleToken(tokens[index] ?? null)
  tokens[index] = next
  const label = next === 'good' ? 'blue Good token' : next === 'evil' ? 'red Evil token' : 'cleared token'
  commit({ ...state.value, tokens }, `Quest ${index + 1}: ${label}.`)
}

function setVote(vote: VoteMark) {
  if (vote === state.value.vote) return
  commit(
    { ...state.value, vote },
    vote === null ? 'Vote marker cleared.' : `Vote marker on ${vote}.`,
  )
}

function beginNameEdit() {
  if (!nameBaseline) nameBaseline = cloneBoard(state.value)
}

function onName(index: number, event: Event) {
  const value = (event.target as HTMLTextAreaElement).value.slice(0, 160)
  const names = [...state.value.names]
  names[index] = value
  state.value = { ...state.value, names }
}

function endNameEdit() {
  if (!nameBaseline) return
  const changed = nameBaseline.names.some((name, index) => name !== state.value.names[index])
  if (changed) {
    past.value = pushHistory(past.value, nameBaseline)
    status.value = 'Quest names updated.'
  }
  nameBaseline = null
}

function undo() {
  const previous = past.value[past.value.length - 1]
  if (!previous) return
  nameBaseline = null
  armedReset.value = false
  past.value = past.value.slice(0, -1)
  state.value = cloneBoard(previous)
  status.value = 'Undid the last change.'
}

function resetBoard() {
  if (!armedReset.value) {
    armedReset.value = true
    status.value = 'Press Reset Board again to clear the tableau.'
    return
  }
  const players = state.value.players
  commit({ ...createBoard(players), players }, 'Board reset. Player count kept.')
}

async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen()
    } else {
      await document.documentElement.requestFullscreen()
    }
  } catch {
    status.value = 'Fullscreen is not available in this browser.'
  }
}

document.addEventListener('fullscreenchange', () => {
  fullscreen.value = Boolean(document.fullscreenElement)
})

function questLabel(index: number): string {
  const token = state.value.tokens[index]
  const result = token === 'good' ? 'Good token' : token === 'evil' ? 'Evil token' : 'no token'
  const fails = index === 3 && twoFails.value ? ', two fails required' : ''
  return `Quest ${index + 1}, team of ${sizes.value[index]}, ${result}${fails}. Click to change the token.`
}
</script>

<template>
  <main class="screen">
    <Landscape />
    <p class="sr-only" aria-live="polite">{{ status }}</p>

    <section class="cartouche" aria-label="Table size">
      <h1 class="wordmark">Avalon</h1>
      <div class="player-row" role="group" aria-label="Number of players">
        <button
          v-for="count in PLAYER_COUNTS"
          :key="count"
          type="button"
          :aria-pressed="state.players === count"
          @click="setPlayers(count)"
        >
          {{ count }}
        </button>
      </div>
      <p class="minions">
        <strong>{{ minions }}</strong>
        <span>Minions of Mordred</span>
      </p>
    </section>

    <div class="layout">
      <aside class="vote-track" aria-label="Vote track">
        <p class="vote-title">Vote Track</p>
        <p class="vote-note">Five rejects and Evil wins</p>
        <div class="vote-holes">
          <button
            v-for="mark in 5"
            :key="mark"
            type="button"
            :class="{ final: mark === 5 }"
            :aria-pressed="state.vote === mark"
            :aria-label="`Move vote marker to ${mark}`"
            @click="setVote(mark as VoteMark)"
          >
            {{ mark }}
          </button>
        </div>
        <button class="vote-reset" type="button" :disabled="state.vote === null" @click="setVote(null)">
          Reset
        </button>
      </aside>

      <section class="quests" aria-label="Quests">
        <article v-for="(size, index) in sizes" :key="ROMAN[index]" class="quest">
          <div class="ribbon-slot">
            <p v-if="index === 3 && twoFails" class="ribbon">Two Fails Required</p>
          </div>

          <button
            class="peg"
            type="button"
            :aria-pressed="state.currentQuest === index"
            :aria-label="`Move the quest marker to quest ${index + 1}`"
            @click="setCurrentQuest(index)"
          >
            <svg v-if="state.currentQuest === index" class="marker" viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="32" r="26" fill="#f0d48a" stroke="#6a4a18" stroke-width="4" />
              <circle cx="32" cy="32" r="10" fill="#7a2430" />
            </svg>
            <span v-else class="peg-hole" />
          </button>

          <button
            class="circle"
            :class="{ current: state.currentQuest === index }"
            type="button"
            :aria-label="questLabel(index)"
            @click="cycleQuest(index)"
          >
            <span v-if="state.tokens[index]" class="token" :class="state.tokens[index]">
              <svg v-if="state.tokens[index] === 'good'" viewBox="0 0 64 64" aria-hidden="true">
                <circle cx="32" cy="32" r="8" fill="none" stroke="#f6e7b8" stroke-width="3" />
                <path d="M32 10 v12 M32 42 v12 M10 32 h12 M42 32 h12" stroke="#f6e7b8" stroke-width="3" />
              </svg>
              <svg v-else viewBox="0 0 64 64" aria-hidden="true">
                <path d="M32 8 l8 18 h18 l-14 12 6 18 -18 -12 -18 12 6 -18 -14 -12 h18 z" fill="#2a0c10" />
              </svg>
            </span>
          </button>

          <p class="team-size">{{ size }}</p>
          <textarea
            class="names"
            :value="state.names[index]"
            rows="2"
            maxlength="160"
            spellcheck="false"
            autocomplete="off"
            :aria-label="`Players who went on quest ${index + 1}`"
            placeholder="Who went"
            @focus="beginNameEdit"
            @input="onName(index, $event)"
            @blur="endNameEdit"
          />
        </article>
      </section>
    </div>

    <div class="controls">
      <button type="button" :disabled="past.length === 0" @click="undo">Undo</button>
      <button type="button" :class="{ armed: armedReset }" :aria-pressed="armedReset" @click="resetBoard">
        {{ armedReset ? 'Confirm reset' : 'Reset Board' }}
      </button>
      <button type="button" @click="toggleFullscreen">
        {{ fullscreen ? 'Exit Fullscreen' : 'Fullscreen' }}
      </button>
    </div>
  </main>
</template>
