//5. Dari hasil nomor 4, silakan lakukan perubahan kembali menjadi sample output seperti table di bawah. Petunjuk:
//a. Lakukan operasi matematika terhadap huruf tersebut hingga menjadi huruf baru.
//b. Lakukan perubahan kembali ke bentuk bilangan (menggunakan kamus) dan pastikan telah sesuai dengan bentukan contoh di bawah.

// ===============================
// Soal Coding Test - Step 1 → 5 (Final Version)
// ===============================

const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

// Kamus Langkah 5 (huruf besar -> angka)
const step5Dict = {
    A: 1, B: 1, E: 3, F: 3, I: 5, J: 5, N: 7, O: 7, T: 9, Z: 9
};

function convertLettersToFinalNumbers(letters) {
    const result = [];
    const unknown = [];

    for (let i = 0; i < letters.length; i++) {
        const ch = letters[i].toUpperCase();
        if (ch === ' ' || ch === '') continue;
        if (step5Dict.hasOwnProperty(ch)) {
            result.push(step5Dict[ch]);
        } else {
            // kalau ada huruf di luar kamus, tandai sebagai null dan catat
            result.push(null);
            unknown.push({ index: i, char: ch });
        }
    }

    return { numbers: result, unknown };
}

// Terima input (bisa "A B E F I A B B E" atau "ABEFIABBE")
rl.question("Masukkan deret huruf (contoh: A B E F I A B B E  atau  ABEFIABBE): ", (input) => {
    if (!input || input.trim().length === 0) {
        console.log("Input kosong. Berhenti.");
        rl.close();
        return;
    }

    // normalisasi: hapus spasi antar (tetap simpan huruf sendiri)
    const letters = input.replace(/\s+/g, '').split('');

    const { numbers, unknown } = convertLettersToFinalNumbers(letters);

    if (unknown.length > 0) {
        console.log("\n⚠️  Terdapat huruf yang tidak ada di kamus langkah 5:");
        unknown.forEach(u => console.log(` - posisi ${u.index + 1}: '${u.char}'`));
        console.log("Mohon pastikan huruf hanya A, B, E, F, I, J, N, O, T, Z.");
    }

    // Tampilkan hasil: hanya angka yang valid (untuk posisi unknown tampil '?')
    const display = numbers.map(n => (n === null ? '?' : n)).join(' ');
    console.log("\nHasil (angka):");
    console.log(display);

    rl.close();
});
