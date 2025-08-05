<script setup lang="ts">
import { defineProps, computed, ref, watch } from 'vue';
import type { SudokuCell } from '../types/sudoku';
import { useGameStore } from '../store/game';

const isShaking = ref(false);

const props = defineProps<{
  cellData: SudokuCell;
  row: number;
  col: number;
}>();

const gameStore = useGameStore();

watch(() => props.cellData.value, () => {
  if (props.cellData.isError) {
    isShaking.value = true;
    setTimeout(() => {
      isShaking.value = false;
    }, 500);
  }
});

const animationDelay = computed(() => {
  const delay = (props.row * 50) + (props.col * 20);
  return `${delay}ms`;
});

const isSelected = computed(() => {
  return gameStore.selectedCell?.row === props.row && gameStore.selectedCell?.col === props.col;
});

function handleCellClick() {
  gameStore.selectCell(props.row, props.col);
}

function handleDoubleClick() {
  if (props.cellData.isError) {
    gameStore.resetCell(props.row, props.col);
  }
}
</script>

<template>
  <div 
    class="cell"
    :class="[
      { 
        'is-prefilled': cellData.isPrefilled,
        'is-error': cellData.isError,
        'is-correct': cellData.isCorrect,
        'is-selected': isSelected,
        'is-win-state': gameStore.isGameComplete,
        'shake-error': isShaking ,
        'is-in-completed-box': cellData.isInCompletedBox && !gameStore.isGameComplete
      },
      {
        'border-right': (col + 1) % 3 === 0,
        'border-bottom': (row + 1) % 3 === 0
      }
    ]"
    :style="{ transitionDelay: animationDelay }"
    @click="handleCellClick"
    @dblclick="handleDoubleClick"
  >
    {{ cellData.value }}
  </div>
</template>

<style scoped>
.cell {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1.5rem;
  border: 1px solid #45475a;
  cursor: pointer;
  user-select: none;
  transition: transform 0.3s ease-in-out; 
}

.border-right {
  border-right-color: #6c7086;
  border-right-width: 3px;
}
.border-bottom {
  border-bottom-color: #6c7086;
  border-bottom-width: 3px;
}

.cell:not(.is-selected):not(.is-prefilled):hover {
  background-color: #585b70;
  transition: background-color 0.2s;
}

.is-prefilled {
  color: #bac2de;
  font-weight: bold;
  cursor: not-allowed;
}
.cell.is-prefilled {
  background-color: #585b70;
}
.cell.is-prefilled:hover {
  background-color: #585b70;
}
.is-error {
  color: #f38ba8;
  text-decoration: line-through;
  text-decoration-thickness: 2px;
}

.is-correct {
  color: #a6e3a1; 
  font-weight: bold;
}

.is-selected {
  background-color: #f9e2af;
  color: #1e1e2e;
}

.is-selected.is-error {
  background-color: #f9e2af;
  color: #f38ba8;
}

.is-selected.is-correct {
  background-color: #f9e2af;
  color: #a6e3a1;
}

.is-win-state {
  background-color: #a6e3a1;
  color: #1e1e2e;
  transform: scale(1.1);
  border-color: #a6e3a1;
  transition: all 0.4s ease-in-out;
}

/* HATA ANIMASYONU */
@keyframes shake {
  10%, 90% { transform: translateX(-1px); }
  20%, 80% { transform: translateX(2px); }
  30%, 50%, 70% { transform: translateX(-4px); }
  40%, 60% { transform: translateX(4px); }
}
/* 3x3 ANIMASYONU */
@keyframes box-complete-flash {
  0% {
    background-color: transparent;
  }
  50% {
    background-color: #89b4fa;
  }
  100% {
    background-color: transparent;
  }
}

.is-in-completed-box {
  animation: box-complete-flash 0.8s ease-in-out;
}
.shake-error {
  animation: shake 0.5s ease-in-out;
}
</style>