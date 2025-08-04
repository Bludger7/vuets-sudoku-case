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
  grid-template-columns: repeat(9, 50px);
  grid-template-rows: repeat(9, 50px); /* Sabit genişlik verdim çünkü render ederken hücreler sorun yaratıyordu */
  border: 3px solid #6c7086;
  border-radius: 5px;
  background-color: #313244;
}

</style>