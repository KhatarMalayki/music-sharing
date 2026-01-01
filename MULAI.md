# 🎬 Panduan Memulai - Watch Together

Selamat datang! Ini adalah panduan lengkap dalam Bahasa Indonesia untuk memulai aplikasi Watch Together.

---

## 📋 Yang Anda Butuhkan

Sebelum memulai, pastikan Anda sudah menginstall:

- **Node.js versi 16 atau lebih baru** ([Download di sini](https://nodejs.org/))
- **npm** (sudah termasuk saat install Node.js)
- **Browser modern** (Chrome, Firefox, atau Edge)
- **Koneksi internet** yang stabil

---

## 🚀 Cara Instalasi

### Langkah 1: Install Dependencies

Buka terminal/command prompt, lalu jalankan:

```bash
# Masuk ke folder server
cd server
npm install

# Masuk ke folder client
cd ../client
npm install
```

**Catatan untuk Windows:** Anda bisa double-click file `start.bat` untuk instalasi otomatis!

---

## ▶️ Cara Menjalankan Aplikasi

### Cara 1: Otomatis (Windows)

Double-click file **`start.bat`** di folder utama. Selesai!

### Cara 2: Manual (Semua OS)

Buka **DUA terminal/command prompt** terpisah:

**Terminal 1 - Jalankan Server:**
```bash
cd server
npm start
```

**Terminal 2 - Jalankan Client:**
```bash
cd client
npm run dev
```

### Cara 3: Linux/Mac dengan Script

```bash
chmod +x setup.sh start.sh
./start.sh
```

---

## 🌐 Membuka Aplikasi

Setelah kedua server berjalan, buka browser dan kunjungi:

**http://localhost:5173**

---

## 📖 Cara Menggunakan

### 1️⃣ Membuat Room

1. Klik tombol **"Create Room"** di halaman utama
2. Anda akan diarahkan ke room dengan kode unik
3. Salin link room dan bagikan ke teman-teman

### 2️⃣ Bergabung ke Room

1. Klik tombol **"Join Room"** di halaman utama
2. Masukkan kode room yang Anda terima
3. Klik **"Join"**

### 3️⃣ Memutar Video

1. Copy URL video dari YouTube, Vimeo, atau platform lain
2. Paste di kotak input "Paste YouTube, Vimeo, or other video URL..."
3. Klik tombol **"Load Video"**
4. Video akan otomatis dimuat untuk semua pengguna!

### 4️⃣ Menggunakan Chat

1. Masukkan username Anda saat pertama kali
2. Ketik pesan di kotak chat
3. Tekan Enter atau klik tombol **"Send"**
4. Semua orang di room akan melihat pesan Anda

### 5️⃣ Kontrol Video

- **Host** (pembuat room) bisa mengontrol play, pause, dan seek
- Semua orang akan melihat video yang sama secara sinkron
- Volume dan fullscreen bisa diatur masing-masing

---

## 🎥 Platform Video yang Didukung

✅ **YouTube** - https://youtube.com/watch?v=xxxxx  
✅ **Vimeo** - https://vimeo.com/xxxxx  
✅ **Dailymotion** - https://dailymotion.com/video/xxxxx  
✅ **SoundCloud** - https://soundcloud.com/xxxxx  
✅ **Twitch** - https://twitch.tv/xxxxx  
✅ **Facebook** - Video Facebook  
✅ **Dan banyak lagi!**

---

## ❓ Masalah Umum & Solusi

### Server tidak bisa dijalankan

**Masalah:** Port 3001 sudah digunakan

**Solusi (Windows):**
```bash
netstat -ano | findstr :3001
taskkill /PID [nomor_PID] /F
```

**Solusi (Mac/Linux):**
```bash
lsof -ti:3001 | xargs kill -9
```

### Client tidak bisa terhubung ke server

1. Pastikan server sudah berjalan
2. Cek file `client/src/hooks/useSocket.js`
3. Pastikan URL socket adalah `http://localhost:3001`
4. Matikan antivirus/firewall sementara untuk testing

### Video tidak mau dimuat

1. Pastikan URL dimulai dengan `https://`
2. Beberapa video memiliki pembatasan embedding
3. Coba video yang berbeda untuk testing
4. Cek console browser untuk error (tekan F12)

### Chat tidak bisa mengirim pesan

1. Pastikan Anda sudah memasukkan username
2. Periksa koneksi socket (lihat console browser)
3. Refresh halaman dan coba lagi

### Video tidak sinkron antar pengguna

1. Refresh kedua browser/tab
2. Pause lalu play lagi
3. Keluar dan masuk room lagi
4. Periksa koneksi internet Anda

---

## 🔧 Konfigurasi

### Mengubah Port Server

Edit file `server/server.js`:
```javascript
const PORT = process.env.PORT || 3002; // Ganti ke port lain
```

### Mengubah URL Server di Client

Edit file `client/src/hooks/useSocket.js`:
```javascript
const SOCKET_URL = 'http://localhost:3002'; // Sesuaikan dengan port server
```

---

## 📱 Menggunakan di HP/Tablet

1. Pastikan HP/tablet terhubung ke WiFi yang sama dengan komputer
2. Cari IP address komputer Anda:
   - Windows: `ipconfig` di cmd
   - Mac/Linux: `ifconfig` di terminal
3. Buka browser di HP dan kunjungi: `http://[IP_KOMPUTER]:5173`

Contoh: `http://192.168.1.100:5173`

---

## 🌟 Tips & Trik

### 1. Kualitas Video
- Gunakan video dengan kualitas 720p atau 1080p untuk pengalaman terbaik
- Koneksi internet minimal 5 Mbps direkomendasikan

### 2. Jumlah Pengguna
- Tidak ada batasan jumlah pengguna per room
- Namun, performa terbaik dengan < 20 orang per room

### 3. Menyimpan Kode Room
- Bookmark URL room di browser Anda
- Atau salin kode room (8 karakter) untuk digunakan lagi

### 4. Chat
- Username disimpan otomatis di browser
- Maksimal panjang pesan: 500 karakter
- History chat: 100 pesan terakhir

### 5. Keyboard Shortcuts
- **Space**: Play/Pause (jika Anda host)
- **F**: Fullscreen
- **Esc**: Keluar dari fullscreen

---

## 📚 Dokumentasi Lengkap

Untuk informasi lebih detail, lihat:

- **README.md** - Dokumentasi utama (Bahasa Inggris)
- **QUICKSTART.md** - Panduan cepat 5 menit
- **API.md** - Dokumentasi API lengkap
- **TROUBLESHOOTING.md** - Panduan mengatasi masalah
- **DEPLOYMENT.md** - Cara deploy ke production

---

## 🎯 Fitur Utama

### ✨ Real-Time Sync
Video Anda dan teman akan selalu sinkron sempurna!

### 💬 Live Chat
Ngobrol sambil nonton bareng

### 🎮 Kontrol Mudah
Interface yang simpel dan intuitif

### 🔗 Share Mudah
Copy link, share, selesai!

### 🌐 Multi-Platform
Dukung berbagai platform video populer

### 📱 Responsive
Bisa digunakan di HP, tablet, dan desktop

---

## 🚀 Deploy ke Internet

Ingin aplikasi ini bisa diakses dari mana saja? Lihat file **DEPLOYMENT.md** untuk panduan lengkap deploy ke:

- **Vercel** (Frontend) - GRATIS
- **Railway** (Backend) - GRATIS tier tersedia
- **Heroku** (Full-stack)
- **VPS** (DigitalOcean, AWS, dll)

---

## 🤝 Berkontribusi

Ingin menambahkan fitur atau memperbaiki bug?

1. Fork repository ini
2. Buat branch baru (`git checkout -b fitur-baru`)
3. Commit perubahan (`git commit -m 'Menambahkan fitur baru'`)
4. Push ke branch (`git push origin fitur-baru`)
5. Buat Pull Request

Lihat **CONTRIBUTING.md** untuk detail lengkap.

---

## 🆘 Butuh Bantuan?

### Dokumentasi
- Baca file **TROUBLESHOOTING.md** untuk solusi masalah umum
- Cek **README.md** untuk informasi teknis

### Community
- Buka Issue di GitHub jika menemukan bug
- Mulai Discussion untuk bertanya atau diskusi
- Hubungi maintainer jika ada pertanyaan

---

## 📊 Spesifikasi Sistem

### Minimum Requirements
- **RAM**: 2GB
- **Storage**: 200MB
- **Internet**: 2 Mbps
- **Browser**: Chrome 90+, Firefox 88+, Safari 14+

### Recommended Requirements
- **RAM**: 4GB atau lebih
- **Storage**: 500MB
- **Internet**: 5 Mbps atau lebih
- **Browser**: Versi terbaru

---

## ⚡ Performance Tips

### Untuk Koneksi Internet Lambat
1. Gunakan video dengan kualitas lebih rendah (480p)
2. Tutup aplikasi lain yang menggunakan internet
3. Jangan download/upload saat nonton bareng

### Untuk Komputer Lambat
1. Tutup tab browser yang tidak digunakan
2. Tutup aplikasi lain yang berjalan
3. Gunakan browser Chrome untuk performa terbaik

---

## 🎊 Selamat Mencoba!

Anda sudah siap untuk nonton bareng dengan teman-teman!

**Punya pertanyaan?** Jangan ragu untuk bertanya di Issues atau Discussions.

**Menemukan bug?** Laporkan di GitHub Issues dengan detail lengkap.

**Suka dengan project ini?** Beri ⭐ di GitHub dan share ke teman-teman!

---

## 📞 Kontak & Support

- 📖 **Dokumentasi**: Lihat file README.md
- 🐛 **Bug Report**: Buka issue di GitHub
- 💡 **Feature Request**: Buka issue dengan label "enhancement"
- 💬 **Diskusi**: Gunakan GitHub Discussions

---

## 📜 Lisensi

Project ini menggunakan lisensi MIT - bebas digunakan untuk keperluan apapun!

---

**Selamat Menonton Bareng! 🍿🎬**

Dibuat dengan ❤️ menggunakan React, Socket.IO, dan teknologi open-source lainnya.

Terinspirasi dari [Watch2Gether (w2g.tv)](https://w2g.tv/)