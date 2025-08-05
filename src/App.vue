<script setup lang="ts">
import { onMounted, onBeforeUnmount, watch, computed } from 'vue';
import { useGameStore } from './store/game';
import SudokuGrid from './components/SudokuGrid.vue';
import GameInfo from './components/GameInfo.vue';
import AvailableDigits from './components/AvailableDigits.vue';
import GameActions from './components/GameActions.vue'; 
import type { CellValue } from './types/sudoku';
import Leaderboard from './components/Leaderboard.vue';

const gameStore = useGameStore();

function handleKeyPress(event: KeyboardEvent) {
  if (!gameStore.selectedCell || !gameStore.board) {
    return;
  }

  // Seçili hücrenin önceden doldurulmuş olup olmadığını kontrol eder
  const cell = gameStore.board[gameStore.selectedCell.row][gameStore.selectedCell.col];
  if (cell.isPrefilled) {
    return;
  }

  // Gelen tuş 1-9 arasında bir rakam mı?
  if (/[1-9]/.test(event.key)) {
    const parsedValue = parseInt(event.key);

    if (!isNaN(parsedValue)) {
      gameStore.updateSelectedCellValue(parsedValue as CellValue);
    }
  } 
  else if (event.key === 'Backspace' || event.key === 'Delete') {
    gameStore.updateSelectedCellValue(null);
  }
}

function handleVisibilityChange() {
  if (document.hidden) {
    gameStore.stopTimer();
  } 
  else if (!gameStore.isGameComplete) {
    gameStore.startTimer();
  }
}

const finalScoreMessage = computed(() => {
  return `Congratz you won! \nFinal Score: ${gameStore.score}`;
});

watch(() => gameStore.isGameWon, (isWon) => {
  if (isWon && !gameStore.isGameComplete) {
    gameStore.finalizeScore();
  }
});

onMounted(() => {
  gameStore.loadRecords();
  gameStore.createNewGame('beginner');
  window.addEventListener('keydown', handleKeyPress);
  document.addEventListener('visibilitychange', handleVisibilityChange);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeyPress);
  document.removeEventListener('visibilitychange', handleVisibilityChange);
  gameStore.stopTimer();
});
</script>

<template>
  <main class="app-container">
    <div v-if="gameStore.isGameComplete" class="win-overlay">
      <div class="win-message">
        <h2>Tebrikler!</h2>
        <pre class="final-score">{{ finalScoreMessage }}</pre>
        <button @click="gameStore.createNewGame(gameStore.difficulty)" class="action-button new-game">
          Play Again!
        </button>
      </div>
    </div>

    <header>
      <h1>VUE-DOKU</h1>
    </header>

    <GameInfo v-if="gameStore.board" />
    <div class="game-layout">
      <SudokuGrid v-if="gameStore.board" :key="gameStore.gameId" />
      <AvailableDigits v-if="gameStore.board" />
    </div>
    <GameActions v-if="gameStore.board" />
    <Leaderboard />
  </main>
</template>

<style>
:root {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  margin: 0;
  display: flex;
  place-items: center;
  min-width: 320px;
  min-height: 100vh;
  background-color: #1e1e2e;
  color: #cdd6f4;
}
.app-container {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem 1rem;
  text-align: center;
  box-sizing: border-box;
}

.game-layout {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 1.5rem;
  
  flex-direction: column; 
  align-items: center;
}

@media (min-width: 768px) {
  .game-layout {
    flex-direction: row;
    align-items: flex-start;
  }
}
.win-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
.win-message {
  background-color: #313244;
  padding: 40px;
  border-radius: 10px;
  text-align: center;
  border: 2px solid #a6e3a1;
}
.win-message h2 {
  margin-top: 0;
  color: #a6e3a1;
}
.win-message p {
  font-size: 1.2rem;
}
.win-message .action-button {
  padding: 10px 20px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  border: none;
  border-radius: 5px;
  color: #1e1e2e;
  transition: background-color 0.2s;
  background-color: #a6e3a1;
  margin-top: 20px;
}
.final-score {
  white-space: pre-wrap;
  font-family: inherit;
  font-size: 1.2rem;
  margin: 1rem 0;
}
</style>