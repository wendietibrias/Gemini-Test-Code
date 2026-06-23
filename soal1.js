const students = [
  { name: 'Ayu', score: 88 },
  { name: 'Budi', score: 52 },
  { name: 'Citra', score: 75 },
  { name: 'Dani', score: 45 },
  { name: 'Eka', score: 91 }
];

// a. Fungsi murni untuk konversi angka ke huruf
const toLetterGrade = (score) => {
  if (score >= 80) return 'A';
  if (score >= 70) return 'B';
  if (score >= 60) return 'C';
  if (score >= 50) return 'D';
  return 'E';
};

// b. Menambahkan field grade tanpa mengubah data asli (immutability)
const addGrades = (dataStudents) => {
  return dataStudents.map(student => ({
    ...student,
    grade: toLetterGrade(student.score)
  }));
};

// c. Menyaring mahasiswa yang lulus (nilai >= 60)
const getPassedStudents = (dataStudents) => {
  return dataStudents.filter(student => student.score >= 60);
};

// d. Menghitung rata-rata nilai keseluruhan (2 desimal)
const calculateAverage = (dataStudents) => {
  if (dataStudents.length === 0) return 0;
  const totalScore = dataStudents.reduce((sum, student) => sum + student.score, 0);
  return parseFloat((totalScore / dataStudents.length).toFixed(2));
};

// --- PENGUJIAN SOAL 1 ---
console.log("1a. Mahasiswa dengan Grade:");
console.log(addGrades(students));

console.log("\n1b. Mahasiswa yang Lulus:");
console.log(getPassedStudents(students));

console.log("\n1c. Rata-rata Nilai Keseluruhan:");
console.log(calculateAverage(students));
module.exports = { addGrades,getPassedStudents,calculateAverage }