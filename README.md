# Vue 3 & TypeScript Sudoku Oyunu

---

### 🇹🇷 Türkçe
 Vue 3 (Composition API), TypeScript ve Pinia gibi modern frontend teknolojileri kullanıldı

#### 📜 Proje Gereksinimleri ve Özellikler

Bu proje, verilen tüm ana ve bonus gereksinimleri karşılamak amacıyla geliştirilmiştir.

##### Ana Oynanış Özellikleri
- **Dört Farklı Zorluk Seviyesi:** Başlangıç, Orta, Zor ve Uzman.
- **Rastgele ve Benzersiz Tahtalar:** Her "Yeni Oyun" butonu, çözümü olan benzersiz bir Sudoku tahtası oluşturur.
- **Anlık Hata Kontrolü:** Kullanıcının girdiği her rakam anında doğrulanır ve hatalı girişler görsel olarak belirtilir.
- **Skor Sistemi:**
  - Her doğru hamle için **+5 puan**.
  - Her hatalı hamle için **-1 puan** cezası (bu ceza kalıcıdır).
  - Her ipucu kullanımı için artan ceza puanı (**-3, -4, -5...**).
  - Oyun bittiğinde skora **(500 - geçen saniye)** formülüyle zaman bonusu eklenir.
- **İnteraktif Oyun Tablosu:**
  - Klavye ile rakam girişi ve silme.
  - Hatalı bir hücreye çift tıklayarak değeri temizleme.

##### Bonus Özellikler ve Geliştirmeler
- **🏆 Liderler Tablosu:** En yüksek 3 skor, tarayıcının `localStorage`'ı kullanılarak saklanır ve sayfa yenilense bile kaybolmaz.
- **↩️ Geri Al / İleri Al (Undo/Redo):** Kullanıcı yaptığı hamleleri geri ve ileri alabilir.
- **💡 İpucu Sistemi:** Kullanıcılar en fazla 10 ipucu kullanabilir. Her kullanımda rastgele bir boş hücre doldurulur ve ceza puanı uygulanır.
- **⏸️ Otomatik Duraklatma:** Kullanıcı tarayıcıda başka bir sekmeye geçtiğinde oyun zamanlayıcısı otomatik olarak durur ve sekmeye geri dönüldüğünde devam eder.
- **✨ Animasyonlar:**
  - Hatalı girişlerde hücre sarsıntı efekti.
  - Oyun kazanıldığında tüm tahtada beliren "dalga" animasyonu.
  - Bir 3x3'lük kutu tamamlandığında bölgesel "parlama" animasyonu.
- **✅ Testler:** Çekirdek algoritma fonksiyonları (`isValid`, `generateSudoku`) için **Unit Testler** yazılmıştır.
- **🐳 Docker Desteği:** Proje, bir `Dockerfile` ile tamamen "containerize" edilmiştir ve tek komutla çalıştırılabilir.
- **📱 Responsive Tasarım:** Uygulama, mobil cihazlardan geniş masaüstü ekranlarına kadar tüm ekran boyutlarında düzgün bir şekilde görüntülenir.

#### 🛠️ Kullanılan Teknolojiler
- **Backend:** [Node.js](https://nodejs.org/), [Express.js](https://expressjs.com/), [CORS](https://expressjs.com/en/resources/middleware/cors.html)
- **Framework:** [Vue 3](https://vuejs.org/) (Composition API & `<script setup>`)
- **Dil:** [TypeScript](https://www.typescriptlang.org/)
- **State Management:** [Pinia](https://pinia.vuejs.org/)
- **Build Aracı:** [Vite](https://vitejs.dev/)
- **Test:** [Vitest](https://vitest.dev/)
- **Deployment:** [Docker](https://www.docker.com/) & [Nginx](https://www.nginx.com/)

#### 🚀 Projeyi Çalıştırma

Bu full-stack uygulama, `docker-compose` kullanılarak tek bir komutla ayağa kaldırılabilir.

##### Docker Compose ile Çalıştırma (Tavsiye Edilen Yöntem)
Bilgisayarınızda Docker ve Docker Compose'un kurulu olması gerekmektedir.

1.  **Repoyu klonlayın:**
    ```bash
    git clone (https://github.com/Bludger7/vuets-sudoku-case.git)
    cd vuets-sudoku-case
    ```

2.  **Uygulamayı başlatın:**
    ```bash
    docker-compose up --build
    ```
    Bu komut, hem backend hem de frontend servisleri için gerekli imajları oluşturacak ve container'ları başlatacaktır.

- **Frontend Uygulaması:** `http://localhost:8080`
- **Backend API:** `http://localhost:3000`

##### Unit Testleri Çalıştırma
```bash
npm test
```

##### Lokal Geliştirme Ortamı (Docker Olmadan)
Uygulamayı geleneksel yöntemle, iki ayrı terminalde çalıştırmak için:

1.  **Repoyu klonlayın ve tüm bağımlılıkları yükleyin:**
    ```bash
    git clone (https://github.com/Bludger7/vuets-sudoku-case.git)
    cd vuets-sudoku-case
    npm install       # Frontend bağımlılıkları için
    cd server
    npm install       # Backend bağımlılıkları için
    cd .. 
    ```

2.  **Backend sunucusunu başlatın (1. Terminal):**
    ```bash
    cd server
    npm run dev
    ```

3.  **Frontend geliştirme sunucusunu başlatın (2. Terminal):**
    ```bash
    # Projenin ana dizininde
    npm run dev
    ```

---
<br>

### 🇬🇧 English

This project is a feature-rich, modern Sudoku game developed as a technical assessment for Insider. It is built using modern frontend technologies, including Vue 3 (Composition API), TypeScript, and Pinia.


#### 📜 Project Requirements & Features

This project was developed to meet all the main and bonus requirements provided.

##### Core Gameplay Features
- **Four Difficulty Levels:** Beginner, Intermediate, Hard, and Expert.
- **Random & Unique Boards:** Each click on the "New Game" button generates a unique, solvable Sudoku board.
- **Instant Error Checking:** Every number entered by the user is validated in real-time, and incorrect entries are visually indicated.
- **Scoring System:**
  - **+5 points** for every correct move.
  - **-1 point** penalty for every incorrect move (this penalty is permanent).
  - An increasing penalty for each hint used (**-3, -4, -5...**).
  - A time bonus of **(500 - time_in_seconds)** is added to the score upon game completion.
- **Interactive Game Board:**
  - Number input and deletion via the keyboard.
  - Double-clicking an incorrect cell to clear its value.

##### Bonus Features & Enhancements
- **🏆 Leaderboard:** The top 3 high scores are persisted using the browser's `localStorage` and remain available after a page refresh.
- **↩️ Undo/Redo:** Users can undo and redo their moves.
- **💡 Hint System:** Users have a maximum of 10 hints. Using a hint reveals the correct number in a random empty cell and applies a score penalty.
- **⏸️ Auto-Pause:** The game timer automatically pauses when the user switches to another browser tab and resumes upon return.
- **✨ Animations:**
  - A shake effect on cells for incorrect entries.
  - A "wave" animation across the board upon winning the game.
  - A regional "flash" animation when a 3x3 box is completed.
- **✅ Unit Tests:** Unit tests have been written for the core algorithm functions (`isValid`, `generateSudoku`).
- **🐳 Docker Support:** The project is fully containerized with a `Dockerfile` and can be run with a single command.
- **📱 Responsive Design:** The application is fully responsive and displays correctly on all screen sizes, from mobile devices to wide desktops.

#### 🛠️ Tech Stack
- **Backend:** [Node.js](https://nodejs.org/), [Express.js](https://expressjs.com/), [CORS](https://expressjs.com/en/resources/middleware/cors.html)
- **Framework:** [Vue 3](https://vuejs.org/) (Composition API & `<script setup>`)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **State Management:** [Pinia](https://pinia.vuejs.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Testing:** [Vitest](https://vitest.dev/)
- **Deployment:** [Docker](https://www.docker.com/) & [Nginx](https://www.nginx.com/)

#### 🚀 Running the Project

This full-stack application can be launched with a single command using `docker-compose`.

##### Running with Docker Compose (Recommended Method)
You must have Docker and Docker Compose installed on your machine.

1.  **Clone the repository:**
    ```bash
    git clone (https://github.com/Bludger7/vuets-sudoku-case.git)
    cd vuets-sudoku-case
    ```

2.  **Launch the application:**
    ```bash
    docker-compose up --build
    ```
    This command will build the necessary images for both the backend and frontend services and start the containers.

- **Frontend Application:** `http://localhost:8080`
- **Backend API:** `http://localhost:3000`

##### Running Unit Tests
```bash
npm test
```

##### Local Development (Without Docker)
To run the application the traditional way in two separate terminals:

1.  **Clone the repository and install all dependencies:**
    ```bash
    git clone (https://github.com/Bludger7/vuets-sudoku-case.git)
    cd vuets-sudoku-case
    npm install       # For frontend dependencies
    cd server
    npm install       # For backend dependencies
    cd ..
    ```

2.  **Start the backend server (Terminal 1):**
    ```bash
    cd server
    npm run dev
    ```

3.  **Start the frontend development server (Terminal 2):**
    ```bash
    # In the project's root directory
    npm run dev
    ```