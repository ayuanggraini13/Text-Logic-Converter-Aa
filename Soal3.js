//Konversikan hasil dari nomor 2 dan dikembalikan ke dalam bentuk abjad (huruf besar) sesuai kamus yang diberikan di atas. Ketentuan:
// a. Apabila hasil negative, maka diubah ke bilangan positif.
// b. Huruf yang dipakai adalah huruf besar.
// c. Apabila terdapat abjad range maka diambil huruf pertama (Contoh: B – D, maka diambil huruf B).
// d. Pengambilan huruf diambil secara berurutan (Contoh: A B E F = 6, bukan A A A A A A = 6).
//===============================
//Soal Coding Test - Step 1, 2, dan 3
//===============================

const readline = require('readline');

const numToLetter = ["A", "B", "E", "F", "I", "J", "N", "O", "T", "Z"];

function convertTotalToLetters(total) {
    const N = Math.abs(Math.trunc(total)); // gunakan nilai absolut dan integer
    const seq = [];

    // selalu mulai dengan 0
    seq.push(0);

    // tambahkan 1,2,3,... selama sum + i <= N
    let sum = 0;
    let i = 1;
    while (sum + i <= N) {
        seq.push(i);
        sum += i;
        i++;
    }

    // sisa yang belum tercapai -> representasikan dengan pola [0,1] sebanyak rem
    const rem = N - sum;
    for (let r = 0; r < rem; r++) {
        seq.push(0);
        seq.push(1);
    }

    // konversi ke huruf (pakai modulo 10 jika angka >= 10)
    return seq.map(d => numToLetter[d % 10]);
}

// CLI kecil
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Masukkan angka hasil Langkah 2 (boleh negatif): ", ans => {
    const total = Number(ans);
    if (Number.isNaN(total)) {
        console.log("Input bukan angka valid.");
        rl.close();
        return;
    }
    const letters = convertTotalToLetters(total);
    console.log("\nDeret angka yang dibentuk (internal):");

    // tampilkan deret angka juga (untuk verifikasi)
    // reconstruct numeric sequence to display
    const N = Math.abs(Math.trunc(total));
    const numericSeq = [];
    numericSeq.push(0);
    let sum = 0; let j = 1;
    while (sum + j <= N) { numericSeq.push(j); sum += j; j++; }
    const rem = N - sum;
    for (let r = 0; r < rem; r++) { numericSeq.push(0); numericSeq.push(1); }

    console.log(numericSeq.join(" "));
    console.log("\nOutput (huruf besar):");
    console.log(letters.join(" "));
    rl.close();
});
