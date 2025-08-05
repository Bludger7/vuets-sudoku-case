
import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import type { GameRecord } from './types/sudoku';

const app = express();
const PORT = 3000;
const DB_PATH = path.join(__dirname, 'records.json');

app.use(cors());
app.use(express.json());

const readRecords = async (): Promise<GameRecord[]> => {
  try {
    const data = await fs.readFile(DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const writeRecords = async (records: GameRecord[]): Promise<void> => {
  await fs.writeFile(DB_PATH, JSON.stringify(records, null, 2));
};

app.get('/api/records', async (req, res) => {
  const records = await readRecords();
  res.json(records);
});

app.post('/api/records', async (req, res) => {
  const newRecord = req.body as GameRecord;
  const records = await readRecords();

  const updatedRecords = [...records, newRecord]
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  await writeRecords(updatedRecords);
  res.status(201).json(updatedRecords);
});

app.listen(PORT, () => {
  console.log(`Sudoku API sunucusu http://localhost:${PORT} adresinde çalışıyor.`);
});