<script setup lang="ts">
import Cell from './Cell.vue';
import { useGameStore } from '../store/game';

const gameStore = useGameStore();
</script>

<template>
  <div class="sudoku-grid">
    <Cell 
      v-for="(cell, index) in gameStore.flatBoard"
      :key="index"
      :cell-data="cell"
      :row="Math.floor(index / 9)"
      :col="index % 9"
    />
  </div>
</template>

<style scoped>
.sudoku-grid {
  display: grid;
  grid-template-columns: repeat(9, 1fr);
  grid-template-rows: repeat(9, 1fr);
  
  width: 100%;
  max-width: 480px;
  aspect-ratio: 1 / 1;
  
  border: 3px solid #6c7086;
  border-radius: 5px;
  background-color: #313244;
  margin: 0 auto;
  box-sizing: border-box;
}

</style>