// 4. Konversikan hasil nomor 3 menjadi sample output seperti table di bawah. Petunjuk:
// a. Ubah input yang didapat menjadi sebuah bilangan kembali (bisa menggunakan kamus di atas).
// b. Lakukan operasi matematika terhadap bilangan tersebut hingga menjadi bilangan baru.
// c. Lakukan perubahan kembali ke bentuk abjad (menggunakan kamus) dan pastikan telah sesuai dengan bentukan contoh di bawah.

// ===============================
// Soal Coding Test - Step 1 → 4
// ===============================

const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ===== Kamus berdasarkan soal =====
function getUpperCaseValue(ch) {
    if (ch === "A") return 0;
    if ("BCD".includes(ch)) return 1;
    if (ch === "E") return 2;
    if ("FGH".includes(ch)) return 3;
    if (ch === "I") return 4;
    if ("JKLMN".includes(ch)) return 5;
    if (ch === "O") return 6;
    if ("PQRST".includes(ch)) return 7;
    if (ch === "U") return 8;
    if ("VWXYZ".includes(ch)) return 9;
    return null;
}

function getLowerCaseValue(ch) {
    if (ch === "a") return 9;
    if ("bcd".includes(ch)) return 8;
    if (ch === "e") return 7;
    if ("fgh".includes(ch)) return 6;
    if (ch === "i") return 5;
    if ("jklmn".includes(ch)) return 4;
    if (ch === "o") return 3;
    if ("pqrst".includes(ch)) return 2;
    if (ch === "u") return 1;
    if ("vwxyz".includes(ch)) return 0;
    return null;
}

// ===== Step 1: Konversi huruf ke angka =====
function convertToNumbers(text) {
    const result = [];
    for (let ch of text) {
        if (ch === " ") result.push(0);
        else if (/[A-Z]/.test(ch)) result.push(getUpperCaseValue(ch));
        else if (/[a-z]/.test(ch)) result.push(getLowerCaseValue(ch));
    }
    return result;
}

// ===== Step 2: Operasi bergantian (+ - + - ...) =====
function alternatingSum(numbers) {
    if (numbers.length === 0) return 0;
    let result = numbers[0];
    let add = true;
    for (let i = 1; i < numbers.length; i++) {
        if (add) result += numbers[i];
        else result -= numbers[i];
        add = !add;
    }
    return result;
}

// ===== Step 3: Konversi hasil ke huruf besar (fix sesuai soal) =====
const numToLetter = ["A", "B", "E", "F", "I", "J", "N", "O", "T", "Z"];

function convertToLetters(num) {
    const absNum = Math.abs(num);
    const digits = absNum.toString().split("").map(Number);
    const sequence = [];

    for (let d of digits) {
        for (let i = 0; i <= d; i++) {
            sequence.push(i);
        }
    }

    while (sequence.length < 9) {
        sequence.push(...sequence.slice(0, 9 - sequence.length));
    }
    sequence.length = 9;

    return sequence.map(d => numToLetter[d]);
}

// ===== Step 4: Proses ulang huruf menjadi huruf baru =====
const letterToNum = { A: 0, B: 1, E: 2, F: 3, I: 4, J: 5, N: 6, O: 7, T: 8, Z: 9 };

function processStep4(letters) {
    // 1️⃣ ubah huruf ke angka
    const nums = letters.map(l => letterToNum[l] ?? 0);

    // 2️⃣ lakukan operasi bergantian
    const total = alternatingSum(nums);

    // 3️⃣ ubah hasil ke huruf besar (pakai kamus)
    const resultLetters = convertToLetters(total);

    // 4️⃣ tambahkan hasil huruf ke akhir deret awal
    return [...letters.slice(0, letters.length - 2), ...resultLetters.slice(-2)];
}

// ===== Jalankan CLI =====
rl.question("Masukkan kalimat (A-Z, a-z, spasi): ", (input) => {
    console.log("\n===== LANGKAH 1: Konversi Huruf → Angka =====");
    const numbers = convertToNumbers(input);
    console.log(numbers.join(" "));

    console.log("\n===== LANGKAH 2: Operasi Bergantian (+ - + -) =====");
    let expr = "";
    let add = true;
    for (let i = 0; i < numbers.length; i++) {
        if (i === 0) expr += numbers[i];
        else expr += (add ? " + " : " - ") + numbers[i];
        add = !add;
    }
    const total = alternatingSum(numbers);
    console.log(expr, "=", total);

    console.log("\n===== LANGKAH 3: Konversi Hasil ke Huruf Besar =====");
    const letters = convertToLetters(total);
    console.log(letters.join(" "));

    console.log("\n===== LANGKAH 4: Ubah Huruf ke Huruf Baru =====");
    const newLetters = processStep4(letters);
    console.log(newLetters.join(" "));

    console.log("==========================\n");
    rl.close();
});
