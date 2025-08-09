import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { Pool } from 'pg';
import type { GameRecord } from './types/sudoku';

const app = express();
const PORT = process.env.PORT || 3000;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

const createTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS records (
      id SERIAL PRIMARY KEY,
      playerName VARCHAR(50),
      score INT,
      difficulty VARCHAR(20),
      time INT,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  try {
    await pool.query(query);
    console.log('"records" tablosu başarıyla kontrol edildi veya oluşturuldu.');
  } catch (error) {
    console.error('Tablo oluşturulurken hata oluştu:', error);
  }
};

app.use(cors());
app.use(express.json());

app.get('/api/records', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM records ORDER BY score DESC LIMIT 3');
    res.json(result.rows);
  } catch (error) {
    console.error('Kayıtlar alınırken hata:', error);
    res.status(500).json({ message: 'Sunucu hatası: Kayıtlar alınamadı.' });
  }
});

app.post('/api/records', async (req, res) => {
  try {
    const { playerName, score, difficulty, time } = req.body as GameRecord;
    
    const insertQuery = 'INSERT INTO records(playerName, score, difficulty, time) VALUES($1, $2, $3, $4)';
    await pool.query(insertQuery, [playerName, score, difficulty, time]);

    const result = await pool.query('SELECT * FROM records ORDER BY score DESC LIMIT 3');
    res.status(201).json(result.rows);
  } catch (error) {
    console.error('Kayıt kaydedilirken hata:', error);
    res.status(500).json({ message: 'Sunucu hatası: Kayıt kaydedilemedi.' });
  }
});

app.listen(PORT, () => {
  createTable();
  console.log(`Sudoku API sunucusu ${PORT} portunda başarıyla çalışıyor.`);
});