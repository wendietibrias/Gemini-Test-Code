// Data simulasi berdasarkan ekspektasi output soal
const transactions = [
  { buyer: 'Ayu', category: 'Elektronik', amount: 500000 },
  { buyer: 'Budi', category: 'Buku', amount: 120000 },
  { buyer: 'Ayu', category: 'Elektronik', amount: 270000 },
  { buyer: 'Citra', category: 'Fashion', amount: 130000 },
  { buyer: 'Budi', category: 'Buku', amount: 100000 },
];

// a. Menghitung total seluruh pendapatan
function totalRevenue(transactions) {
  return transactions.reduce((total, trx) => total + trx.amount, 0);
}

// b. Menghitung pendapatan per kategori
function revenueByCategory(transactions) {
  const grouped = transactions.reduce((acc, trx) => {
    acc[trx.category] = (acc[trx.category] || 0) + trx.amount;
    return acc;
  }, {});

  // Mengubah object menjadi array of object sesuai ekspektasi hasil
  return Object.keys(grouped).map(cat => ({
    category: cat,
    amount: grouped[cat]
  }));
}

// c. Mendapatkan daftar pembeli yang melakukan lebih dari satu transaksi
function repeatBuyers(transactions) {
  const countBuyer = transactions.reduce((acc, trx) => {
    acc[trx.buyer] = (acc[trx.buyer] || 0) + 1;
    return acc;
  }, {});

  return Object.keys(countBuyer).filter(buyer => countBuyer[buyer] > 1);
}

// d. Mendapatkan kategori dengan pendapatan tertinggi (Menggunakan kembali fungsi b)
function topCategory(transactions) {
  const categories = revenueByCategory(transactions);
  
  // Mengurutkan dari yang terbesar ke terkecil
  const sortedCategories = [...categories].sort((a, b) => b.amount - a.amount);
  
  return sortedCategories; // Mengembalikan total by category terurut (Elektronik di atas)
}

// --- PENGUJIAN SOAL 2 ---
console.log("2.1 Total Revenue:");
console.log(totalRevenue(transactions));

console.log("\n2.2 Revenue by Category:");
console.log(revenueByCategory(transactions));

console.log("\n2.3 Repeat Buyers:");
console.log(repeatBuyers(transactions));

console.log("\n2.4 Top Category (Total by Category Sorted):");
console.log(topCategory(transactions));

module.exports = { totalRevenue,repeatBuyers,revenueByCategory,topCategory }