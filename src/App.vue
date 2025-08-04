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
  // Gelen tuş Backspace veya Delete mi?
  else if (event.key === 'Backspace' || event.key === 'Delete') {
    gameStore.updateSelectedCellValue(null); // Hücreyi temizle
  }
}

const finalScoreMessage = computed(() => {
  return `Tebrikler! Oyunu tamamladın.\nFinal Skorun: ${gameStore.score}`;
});

watch(() => gameStore.isGameWon, (isWon) => {
  if (isWon && !gameStore.isGameComplete) {
    console.log('Oyun kazanıldı! Final skoru hesaplanıyor.');
    gameStore.finalizeScore();
  }
});

onMounted(() => {
  gameStore.loadRecords();
  gameStore.createNewGame('beginner');
  window.addEventListener('keydown', handleKeyPress);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeyPress);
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
          Tekrar Oyna
        </button>
      </div>
    </div>

    <header>
      <h1>BABA-DOKU</h1>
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
body {
  background-color: #1e1e2e;
  color: #cdd6f4;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
.app-container {
  text-align: center;
}
.game-layout {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 20px;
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