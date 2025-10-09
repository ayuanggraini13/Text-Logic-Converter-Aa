// Soal 1 :
// Input:
// Kalimat abjad (A-Z, a-z, dan spasi)
// Output:
// 1. Ubahlah daftar kalimat di atas menjadi sebuah bilangan berdasarkan kamus yang telah diberikan.
// ==================================================================================================
// Soal Coding Test - Step 1 (Convert Huruf → Angka)
// ==================================================================================================

const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Fungsi untuk cari nilai berdasarkan range huruf besar
function getUpperCaseValue(ch) {
    if (ch === "A") return 0;
    if ("BCD".includes(ch)) return 1;
    if (ch === "E") return 2;
    if ("FHG".includes(ch)) return 3;
    if (ch === "I") return 4;
    if ("JKLMN".includes(ch)) return 5;
    if (ch === "O") return 6;
    if ("PQRST".includes(ch)) return 7;
    if (ch === "U") return 8;
    if ("VWXYZ".includes(ch)) return 9;
    return null;
}

// Fungsi untuk huruf kecil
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

// Konversi karakter ke angka sesuai kamus
function convertToNumbers(text) {
    const result = [];
    for (let ch of text) {
        if (ch === " ") result.push(0);
        else if (/[A-Z]/.test(ch)) result.push(getUpperCaseValue(ch));
        else if (/[a-z]/.test(ch)) result.push(getLowerCaseValue(ch));
    }
    return result;
}

// Jalankan interaktif
rl.question("Masukkan kalimat (A-Z, a-z, spasi): ", (input) => {
    const numbers = convertToNumbers(input);
    console.log("\n===== HASIL KONVERSI =====");
    console.log(numbers.join(" "));
    console.log("==========================\n");
    rl.close();
});
