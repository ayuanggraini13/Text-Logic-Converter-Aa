// ===============================
// Soal Coding test
// ===============================

const fs = require("fs");
const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ===== Kamus =====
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
    if ("i".includes(ch)) return 5;
    if ("jklmn".includes(ch)) return 4;
    if ("o".includes(ch)) return 3;
    if ("pqrst".includes(ch)) return 2;
    if ("u".includes(ch)) return 1;
    if ("vwxyz".includes(ch)) return 0;
    return null;
}

// ===== Step 1 =====
function convertToNumbers(text) {
    const result = [];
    for (let ch of text) {
        if (ch === " ") result.push(0);
        else if (/[A-Z]/.test(ch)) result.push(getUpperCaseValue(ch));
        else if (/[a-z]/.test(ch)) result.push(getLowerCaseValue(ch));
    }
    return result;
}

// ===== Step 2 =====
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

// ===== Step 3 =====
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

// ===== Step 4 =====
const letterToNum = { A: 0, B: 1, E: 2, F: 3, I: 4, J: 5, N: 6, O: 7, T: 8, Z: 9 };
function processStep4(letters) {
    const nums = letters.map(l => letterToNum[l] ?? 0);
    const total = alternatingSum(nums);
    const resultLetters = convertToLetters(total);
    return [...letters.slice(0, letters.length - 2), ...resultLetters.slice(-2)];
}

// ===== Step 5 =====
const step5Dict = { A: 1, B: 1, E: 3, F: 3, I: 5, J: 5, N: 7, O: 7, T: 9, Z: 9 };
function processStep5(letters) {
    return letters.map(l => step5Dict[l] ?? 1);
}

// ===== Utility: simpan hasil ke file =====
function saveToFile(content) {
    const logLine = `\n[${new Date().toLocaleString()}]\n${content}\n`;
    fs.appendFileSync("hasil_testcase.txt", logLine, "utf8");
}

// ===== Main Menu Logic =====
function runProgram() {
    console.clear();
    console.log("Coding Test QA CLI - Versi Final\n");

    rl.question("Masukkan kalimat (A-Z, a-z, spasi): ", (input) => {
        rl.question("Jalankan sampai langkah ke berapa? (1–5): ", (stepInput) => {
            const step = parseInt(stepInput);

            if (step < 1 || step > 5 || isNaN(step)) {
                console.log("❌ Pilihan langkah tidak valid! Harus antara 1–5.");
                return askRestart();
            }

            let log = `Input: ${input}\nLangkah: ${step}\n\n`;

            console.log("\n================ HASIL PROSES ================");

            // Step 1
            const numbers = convertToNumbers(input);
            console.log("1️  Huruf → Angka:", numbers.join(" "));
            log += `Step 1 (Huruf → Angka): ${numbers.join(" ")}\n`;
            if (step === 1) return endProgram(log);

            // Step 2
            const total = alternatingSum(numbers);
            let expr = "";
            let add = true;
            for (let i = 0; i < numbers.length; i++) {
                if (i === 0) expr += numbers[i];
                else expr += (add ? " + " : " - ") + numbers[i];
                add = !add;
            }
            console.log("\n2️  Operasi Bergantian:", expr, "=", total);
            log += `Step 2 (Operasi Bergantian): ${expr} = ${total}\n`;
            if (step === 2) return endProgram(log);

            // Step 3
            const letters = convertToLetters(total);
            console.log("\n3️  Angka → Huruf Besar:", letters.join(" "));
            log += `Step 3 (Angka → Huruf): ${letters.join(" ")}\n`;
            if (step === 3) return endProgram(log);

            // Step 4
            const newLetters = processStep4(letters);
            console.log("\n4️  Huruf Baru (Langkah 4):", newLetters.join(" "));
            log += `Step 4 (Huruf Baru): ${newLetters.join(" ")}\n`;
            if (step === 4) return endProgram(log);

            // Step 5
            const finalNumbers = processStep5(newLetters);
            console.log("\n5️  Huruf Akhir → Angka:", finalNumbers.join(" "));
            log += `Step 5 (Huruf Akhir → Angka): ${finalNumbers.join(" ")}\n`;

            console.log("\n=============================================");
            endProgram(log);
        });
    });
}

function endProgram(logContent) {
    saveToFile(logContent);
    console.log("\n Hasil disimpan ke file: hasil_testcase.txt");
    askRestart();
}

function askRestart() {
    rl.question("\nIngin mencoba lagi? (y/n): ", (ans) => {
        if (ans.toLowerCase() === "y") {
            runProgram();
        } else {
            console.log("\n Terima kasih! Program selesai.\n");
            rl.close();
        }
    });
}

// Jalankan pertama kali
runProgram();
