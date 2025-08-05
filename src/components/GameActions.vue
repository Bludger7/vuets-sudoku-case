<script setup lang="ts">
import { computed, ref } from 'vue';
import { useGameStore } from '../store/game';
import type { Difficulty } from '../types/sudoku';

const gameStore = useGameStore();
const selectedDifficulty = ref<Difficulty>(gameStore.difficulty);

const canUndo = computed(() => gameStore.currentHistoryIndex > 0);
const canRedo = computed(() => gameStore.currentHistoryIndex < gameStore.history.length - 1);

function startNewGame() {
  gameStore.createNewGame(selectedDifficulty.value);
}
</script>

<template>
  <div class="game-actions">
    <div class="action-group left-group">
      <div class="custom-select-wrapper">
        <label for="difficulty-select"></label>
        <select id="difficulty-select" v-model="selectedDifficulty">
          <option value="beginner">Easy</option>
          <option value="intermediate">Medium</option>
          <option value="hard">Hard</option>
          <option value="expert">Expert</option>
        </select>
        <div class="custom-select-display">
          <span>{{ selectedDifficulty }}</span>
        </div>
      </div>
      <button @click="startNewGame" class="action-button new-game">
        New Game
      </button>
    </div>

    <div class="action-group right-group">
       <button @click="gameStore.undo()" :disabled="!canUndo" class="action-button history-btn">
        ↩️ Undo
      </button>
      <button @click="gameStore.redo()" :disabled="!canRedo" class="action-button history-btn">
        Redo ↪️
      </button>
      <button 
        @click="gameStore.useHint()"
        :disabled="gameStore.remainingHints <= 0 || gameStore.isGameWon"
        class="action-button"
      >
        💡 Hint ({{ gameStore.remainingHints }})
      </button>
    </div>
  </div>
</template>

<style scoped>
.game-actions {
  margin: 20px auto;
  display: flex;
  align-items: center;
  width: 100%;
  
  flex-direction: column;
  gap: 15px;
}

.action-group {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap; 
}

@media (min-width: 768px) {
  .game-actions {
    flex-direction: row;
    justify-content: space-between;
  }
}

label {
  font-size: 0.9rem;
  color: #a6adc8;
}

.custom-select-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  width: 130px;
}

.custom-select-wrapper select {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

.custom-select-display {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background-color: #45475a;
  color: #cdd6f4;
  border: 1px solid #6c7086;
  border-radius: 5px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s ease;
  text-transform: capitalize;
}

.custom-select-wrapper:hover .custom-select-display {
  border-color: #89b4fa;
}

.custom-select-display::after {
  content: '▼';
  font-size: 0.6rem;
  color: #a6adc8;
}

/* --- BUTON STİLLERİ --- */
.action-button {
  padding: 8px 14px;
  font-size: 0.9rem;
  font-weight: bold;
  cursor: pointer;
  border: none;
  border-radius: 5px;
  color: #1e1e2e;
  transition: opacity 0.2s;
  display: flex;
  align-items: center;
  gap: 6px;
  background: bisque;
}

.new-game { background-color: #a6e3a1; }
.history-btn { background-color: #f9e2af; }
.action-button[disabled] {
  background-color: #6c7086;
  cursor: not-allowed;
  opacity: 0.6;
}
.action-button:not(:disabled):hover {
  opacity: 0.85;
}
</style>