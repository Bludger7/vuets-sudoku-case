<script setup lang="ts">
import { useGameStore } from '../store/game';
const gameStore = useGameStore();
</script>

<template>
  <div class="leaderboard-container">
    <h3>🏆 Liderler Tablosu</h3>
    <table v-if="gameStore.records.length > 0">
      <thead>
        <tr>
          <th>Sıra</th>
          <th>Skor</th>
          <th>Zorluk</th>
          <th>Süre</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(record, index) in gameStore.records" :key="index">
          <td>{{ index + 1 }}</td>
          <td>{{ record.score }}</td>
          <td>{{ record.difficulty }}</td>
          <td>{{ Math.floor(record.time / 60) }}:{{ String(record.time % 60).padStart(2, '0') }}</td>
        </tr>
      </tbody>
    </table>
    <p v-else class="no-records">Henüz hiç kayıt yok.</p>
  </div>
</template>

<style scoped>
.leaderboard-container {
  margin-top: 30px;
  padding: 20px;
  background-color: #313244;
  border-radius: 5px;
  width: 100%;
  max-width: 620px;
}
h3 {
  margin-top: 0;
  color: #f9e2af; /* Sarı */
  text-align: center;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 8px 12px;
  text-align: left;
  border-bottom: 1px solid #45475a;
  text-transform: capitalize;
}
th {
  color: #a6adc8;
}
td {
  color: #cdd6f4;
}
tbody tr:last-child td {
  border-bottom: none;
}
.no-records {
  text-align: center;
  color: #a6adc8;
}
</style>