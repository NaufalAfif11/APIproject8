// server.js
const express = require('express');
const bodyParser = require('body-parser');
// Impor file routes Anda
const userRoutes = require('./routes/user.routes'); 
// Impor db.config.js (Ini akan menjalankan koneksi DB)
const db = require('./db.config'); // Pastikan Anda juga sudah membuat file db.config.js

// 1. Inisialisasi Aplikasi Express
const app = express();
const PORT = 8001; // Sesuai panduan praktikum

// 2. Middleware
// Menggunakan body-parser untuk memproses data dari request body (JSON)
app.use(express.json()); // Middleware untuk Express v4.16.0+
app.use(bodyParser.json()); 
app.use(bodyParser.urlencoded({ extended: true }));

// 3. Routing
// Menghubungkan user.routes.js ke path dasar '/api/users' [cite: 93]
app.use('/api/users', userRoutes); 

// 4. Test Route Awal
app.get('/', (req, res) => {
    res.send('Hello, World');
});

// 5. Jalankan Server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
    // Status koneksi DB akan dicetak oleh file db.config.js
});