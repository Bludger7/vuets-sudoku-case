<script setup lang="ts">
import { ref } from 'vue';
import { useGameStore } from '../store/game';
import type { Difficulty } from '../types/sudoku';

const gameStore = useGameStore();
const selectedDifficulty = ref<Difficulty>(gameStore.difficulty);

function startNewGame() {
  gameStore.createNewGame(selectedDifficulty.value);
}

function requestHint() {
  gameStore.useHint();
}
</script>

<template>
  <div class="game-actions">
    <div class="action-group">
      <label for="difficulty-select">Zorluk:</label>
      <select id="difficulty-select" v-model="selectedDifficulty">
        <option value="beginner">Kolay</option>
        <option value="intermediate">Orta</option>
        <option value="hard">Zor</option>
        <option value="expert">Uzman</option>
      </select>
    </div>

    <div class="action-group">
       <button @click="startNewGame" class="action-button new-game">
        Yeni Oyun
      </button>
      <button 
        @click="requestHint"
        :disabled="gameStore.remainingHints <= 0 || gameStore.isGameWon"
        class="action-button"
      >
        💡 İpucu ({{ gameStore.remainingHints }})
      </button>
    </div>
  </div>
</template>

<style scoped>
.game-actions {
  margin: 20px auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 620px;
}
.action-group {
  display: flex;
  align-items: center;
  gap: 10px;
}
label {
  font-size: 1rem;
}
select {
  padding: 8px;
  border-radius: 5px;
  background-color: #45475a;
  color: #cdd6f4;
  border: 1px solid #6c7086;
  font-size: 1rem;
}
.action-button {
  padding: 10px 20px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  border: none;
  border-radius: 5px;
  background-color: #89b4fa; /* Mavi */
  color: #1e1e2e;
  transition: background-color 0.2s;
}
.new-game {
  background-color: #a6e3a1; /* Yeşil */
}
.action-button:hover:not(:disabled) {
  opacity: 0.8;
}
.action-button:disabled {
  background-color: #6c7086;
  cursor: not-allowed;
  opacity: 0.6;
}
</style>