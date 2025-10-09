// 2. Ubah, jumlah, dan kurangkan secara bergantian dari hasil konversi nomor 1.
// Sample Input Sample Output
// 7 + 5 - 2 + 9 - 4 + 5 - 8 12
// 0 + 0 - 7 + 4 - 6 + 7 - 2 + 0 - 2 + 4 - 8 + 6 - 9 + 4 - 7 -16
//Titanic : 12 
//Avenger Game : 16
// ===============================
// Soal Coding Test - Step 1 & 2
// Konversi huruf → angka → operasi bergantian (+ - + - ...)
// ===============================

const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Fungsi utama untuk menghitung hasil operasi bergantian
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

// Fungsi untuk menampilkan ekspresi (contoh: 7 + 5 - 2 + 9 - 4 + 5 - 8)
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

// Jalankan CLI
console.log("===== LANGKAH 2: Operasi Bergantian (+ - + -) =====\n");
rl.question("Masukkan deretan angka dipisahkan spasi (contoh: 7 5 2 9 4 5 8): ", (input) => {
    const numbers = input
        .split(" ")
        .map(Number)
        .filter((n) => !isNaN(n));

    const expr = printAlternatingExpression(numbers);
    const total = alternatingSum(numbers);

    console.log("\nEkspresi:", expr);
    console.log("Hasil =", total);
    rl.close();
});
