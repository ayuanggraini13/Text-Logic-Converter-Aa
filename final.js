// ===============================================
// 💡 CODING TEST CLI FINAL (Langkah 1 → 5)
// Versi lengkap & sesuai soal PDF
// ===============================================

const fs = require("fs");
const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ========== KAMUS LANGKAH 1 ==========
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
    if ("o".includes(ch)) return 3;
    if ("pqrst".includes(ch)) return 2;
    if ("u".includes(ch)) return 1;
    if ("vwxyz".includes(ch)) return 0;
    return null;
}

function convertToNumbers(text) {
    const result = [];
    for (let ch of text) {
        if (ch === " ") result.push(0);
        else if (/[A-Z]/.test(ch)) result.push(getUpperCaseValue(ch));
        else if (/[a-z]/.test(ch)) result.push(getLowerCaseValue(ch));
    }
    return result;
}

// ========== LANGKAH 2: OPERASI BERGANTIAN ==========
function alternatingSum(numbers) {
    if (numbers.length === 0) return 0;
    let result = numbers[0];
    let isAdd = true;
    for (let i = 1; i < numbers.length; i++) {
        if (isAdd) result += numbers[i];
        else result -= numbers[i];
        isAdd = !isAdd;
    }
    return result;
}

function printAlternatingExpression(numbers) {
    if (numbers.length === 0) return "";
    let expr = "" + numbers[0];
    let isAdd = true;
    for (let i = 1; i < numbers.length; i++) {
        expr += (isAdd ? " + " : " - ") + numbers[i];
        isAdd = !isAdd;
    }
    return expr;
}

// ========== LANGKAH 3: KONVERSI HASIL → HURUF BESAR ==========
const numToLetter = ["A", "B", "E", "F", "I", "J", "N", "O", "T", "Z"];

function convertTotalToLetters(total) {
    const N = Math.abs(Math.trunc(total));
    const seq = [];
    seq.push(0);
    let sum = 0, i = 1;
    while (sum + i <= N) {
        seq.push(i);
        sum += i;
        i++;
    }
    const rem = N - sum;
    for (let r = 0; r < rem; r++) {
        seq.push(0);
        seq.push(1);
    }
    return seq.map(d => numToLetter[d % 10]);
}

// ========== LANGKAH 4: HURUF → ANGKA → OPERASI LAGI → HURUF BARU ==========
const letterToNum = { A: 0, B: 1, E: 2, F: 3, I: 4, J: 5, N: 6, O: 7, T: 8, Z: 9 };

function processStep4(letters) {
    const nums = letters.map(l => letterToNum[l] ?? 0);
    const total = alternatingSum(nums);
    const resultLetters = convertTotalToLetters(total);
    // Gabungkan semua huruf lama, tapi ganti 2 terakhir dengan hasil baru (sesuai pola soal)
    return [...letters.slice(0, letters.length - 2), ...resultLetters.slice(-2)];
}

// ========== LANGKAH 5: KONVERSI HURUF AKHIR → ANGKA AKHIR ==========
const step5Dict = { A: 1, B: 1, E: 3, F: 3, I: 5, J: 5, N: 7, O: 7, T: 9, Z: 9 };
function processStep5(letters) {
    return letters.map(l => step5Dict[l] ?? "?");
}

// ========== SIMPAN HASIL KE FILE ==========
function saveToFile(content) {
    const logLine = `\n[${new Date().toLocaleString()}]\n${content}\n`;
    fs.appendFileSync("hasil_testcase.txt", logLine, "utf8");
}

// ========== PROGRAM UTAMA ==========
function runProgram() {
    console.clear();
    console.log("🧮 Coding Test CLI - Langkah 1 s/d 5 (Versi Final)\n");

    rl.question("Masukkan kalimat / angka / huruf (A-Z, a-z, spasi): ", (input) => {
        rl.question("Jalankan sampai langkah ke berapa? (1–5): ", (stepInput) => {
            const step = parseInt(stepInput);
            if (step < 1 || step > 5 || isNaN(step)) {
                console.log("❌ Pilihan langkah tidak valid!");
                return askRestart();
            }

            let log = `Input: ${input}\nLangkah: ${step}\n\n`;
            console.log("\n================ HASIL PROSES ================");

            // LANGKAH 1
            const numbers = convertToNumbers(input);
            if (numbers.length > 0) {
                console.log("1️⃣ Huruf → Angka:", numbers.join(" "));
                log += `Step 1 (Huruf → Angka): ${numbers.join(" ")}\n`;
            }
            if (step === 1) return endProgram(log);

            // LANGKAH 2
            const expr = printAlternatingExpression(numbers);
            const total = alternatingSum(numbers);
            console.log("\n2️⃣ Operasi Bergantian:", expr, "=", total);
            log += `Step 2 (Operasi Bergantian): ${expr} = ${total}\n`;
            if (step === 2) return endProgram(log);

            // LANGKAH 3
            const letters = convertTotalToLetters(total);
            console.log("\n3️⃣ Konversi Hasil ke Huruf Besar:", letters.join(" "));
            log += `Step 3 (Angka → Huruf Besar): ${letters.join(" ")}\n`;
            if (step === 3) return endProgram(log);

            // LANGKAH 4
            const newLetters = processStep4(letters);
            console.log("\n4️⃣ Huruf Baru (Langkah 4):", newLetters.join(" "));
            log += `Step 4 (Huruf Baru): ${newLetters.join(" ")}\n`;
            if (step === 4) return endProgram(log);

            // LANGKAH 5
            const finalNumbers = processStep5(newLetters);
            console.log("\n5️⃣ Huruf Akhir → Angka:", finalNumbers.join(" "));
            log += `Step 5 (Huruf Akhir → Angka): ${finalNumbers.join(" ")}\n`;

            console.log("\n=============================================");
            endProgram(log);
        });
    });
}

function endProgram(logContent) {
    saveToFile(logContent);
    console.log("\n💾 Hasil disimpan ke file: hasil_testcase.txt");
    askRestart();
}

function askRestart() {
    rl.question("\nIngin mencoba lagi? (y/n): ", (ans) => {
        if (ans.toLowerCase() === "y") runProgram();
        else {
            console.log("\n👋 Terima kasih! Program selesai.\n");
            rl.close();
        }
    });
}

runProgram();
