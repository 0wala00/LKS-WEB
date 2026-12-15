const prompt = require('prompt-sync')();

let nama = prompt("Masukan Nama: ");
let umur = Number(prompt("Masukan umur: "));
let pekerjaan = prompt("Masukan pekerjaan: ");

console.log(`Nama : ${nama}`);

console.log(`Umur : ${umur}`);

console.log(`Pekerjaan : ${pekerjaan}`);
