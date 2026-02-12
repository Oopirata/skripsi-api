export function hitungJumlahSemester(tahunMasuk: any) {
    const today = new Date();
    const tahunSekarang = today.getFullYear();
    const bulanSekarang = today.getMonth() + 1; // JavaScript bulan dimulai dari 0
    
    // Tentukan semester saat ini berdasarkan bulan
    let semesterSaatIni;
    if (bulanSekarang > 8 || bulanSekarang <= 1) {
      // Semester ganjil (September-Januari)
      semesterSaatIni = 1;
    } else {
      // Semester genap (Februari-Agustus)
      semesterSaatIni = 2;
    }
    
    // Jika sekarang semester ganjil dan tahun masuk sama dengan tahun sekarang
    if (semesterSaatIni === 1 && tahunMasuk === tahunSekarang) {
      return 1; // Baru semester pertama
    }
    
    // Jika sekarang semester genap dan tahun masuk sama dengan tahun sekarang
    if (semesterSaatIni === 2 && tahunMasuk === tahunSekarang) {
      return 2; // Sudah semester kedua
    }
    
    // Hitung jumlah tahun yang sudah berlalu
    let tahunBerlalu = tahunSekarang - tahunMasuk;
    
    // Jika sekarang semester genap, kurangi setengah tahun dari perhitungan
    if (semesterSaatIni === 2) {
      return tahunBerlalu * 2;
    } else {
      return tahunBerlalu * 2 - 1;
    }
  }