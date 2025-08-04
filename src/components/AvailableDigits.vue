<script setup lang="ts">
import { useGameStore } from '../store/game';
const gameStore = useGameStore();

const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9];
</script>

<template>
  <div class="digits-panel">
    <div 
      v-for="digit in digits"
      :key="digit"
      class="digit"
      :class="{ 'is-complete': gameStore.numberCounts[digit] === 9 }"
    >
      {{ digit }}
    </div>
  </div>
</template>

<style scoped>
.digits-panel {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  width: 150px;
  margin: 20px auto;
}
.digit {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
  background-color: #45475a;
  color: #cdd6f4;
  font-size: 1.5rem;
  font-weight: bold;
  border-radius: 5px;
  transition: all 0.3s;
}
.is-complete {
  background-color: #313244;
  color: #6c7086;
  text-decoration: line-through;
}
</style>