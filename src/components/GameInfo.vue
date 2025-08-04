<script setup lang="ts">
import { useGameStore } from '../store/game';

const gameStore = useGameStore();
</script>

<template>
  <div class="game-info">
    <div class="info-item">
      <span class="label">Zorluk</span>
      <span class="value">{{ gameStore.difficulty }}</span>
    </div>
    <div class="info-item">
      <span class="label">Skor</span>
      <span class="value">{{ gameStore.score }}</span>
    </div>
    <div class="info-item">
      <span class="label">Süre</span>
      <span class="value">{{ gameStore.formattedTime }}</span>
    </div>
  </div>
</template>

<style scoped>
.game-info {
  display: flex;
  justify-content: space-around;
  width: 450px;
  margin: 20px auto;
  padding: 10px;
  background-color: #313244;
  border-radius: 5px;
  text-transform: capitalize;
}
.info-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.label {
  font-size: 0.8rem;
  color: #a6adc8;
}
.value {
  font-size: 1.2rem;
  font-weight: bold;
  color: #cdd6f4;
}
</style>