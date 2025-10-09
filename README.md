# Text-Logic-Converter-Aa
Coding Test – Letter to Number Transformation (Node.js CLI)

Description 

- Logic test ini menggunakan bahasa : Javascript 
- Aplikasi : Command Line 

Aplikasi Node.js ini menerima kalimat (A–Z, a–z, spasi) lalu menjalankan rangkaian transformasi sesuai 

soal:

1. Konversi huruf → angka (kamus besar & kecil)
2. Operasi + / − bergantian pada deret angka
3. Konversi hasil (absolut) → deret huruf besar (dengan pola khusus)
4. Proses ulang huruf → angka → operasi → huruf baru (modifikasi akhir)
5. Konversi huruf akhir → angka akhir (kamus akhir)

Pre-condition : 
- Node.js terpasang (direkomendasikan v14+).
- Check versi : node -v

How to : 
1. Clone atau buat folder project
    - git clone <repo-anda>.git
    - cd <nama-repo>

2. Atau export file javascript ini, agar bisa dijalankan langsung di local 
3. Jalankan file dengan cara ini 
    - node nama-file.js ( contohnya : Soal1.js)
    - Jika hanya ingin check satuan : jalan kan prompt ( Soal1.js atau Soal2.js atau Soal3.js atau Soal4.js atau Soal5.js)
    - Jika ingin mengecek semuanya : jalan kan prompt (final.js)

4. Ikuti prompt interaktif

    - Program akan menanyakan: Masukkan kalimat (A-Z, a-z, spasi):
    - Ketik kalimat contoh: Titanic lalu tekan Enter.
    - Lalu program menanyakan: Jalankan sampai langkah ke berapa? (1–5):
    - Pilih angka antara 1 sampai 5. Misal 5 untuk menjalankan sampai langkah akhir.
    - Setelah selesai, program menyimpan log ke hasil_testcase.txt dan menawarkan opsi untuk coba lagi (y/n).

5. Troubleshooting 
    - Node tidak ditemukan → install Node.js (https://nodejs.org/) lalu cek node -v.
    - File hasil_testcase.txt tidak muncul → pastikan proses memiliki izin tulis pada folder; file dibuat/append secara otomatis.
    - Karakter khusus atau angka masuk → hanya gunakan A–Z, a–z, atau spasi; karakter lain diabaikan dalam konversi.


6. Contoh input : 
    - Titanic

1️⃣ Huruf → Angka: 7 5 2 9 4 5 8
2️⃣ Operasi Bergantian: 7 + 5 - 2 + 9 - 4 + 5 - 8 = 12
3️⃣ Konversi Hasil ke Huruf Besar: A B E F I A B A B
4️⃣ Huruf Baru (Langkah 4): A B E F I A B B E
5️⃣ Huruf Akhir → Angka: 1 1 3 3 5 1 1 1 3

    - Avenger Endgame
    
1️⃣ Huruf → Angka: 0 0 7 4 6 7 2 0 2 4 8 6 9 4 7
2️⃣ Operasi Bergantian: 0 + 0 - 7 + 4 - 6 + 7 - 2 + 0 - 2 + 4 - 8 + 6 - 9 + 4 - 7 = -16
3️⃣ Konversi Hasil ke Huruf Besar: A B E F I J A B
4️⃣ Huruf Baru (Langkah 4): A B E F I J B E
5️⃣ Huruf Akhir → Angka: 1 1 3 3 5 5 1 3
