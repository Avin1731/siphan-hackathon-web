/** FAQ content — static data for the Landing Page FAQ section */

export type FaqItem = {
  q: string
  a: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "Apakah SIPHAN mengumpulkan data browsing saya?",
    a: "Tidak. Semua pemrosesan dilakukan 100% secara lokal di perangkat Anda. Kami tidak mengirim, menyimpan, atau mengakses data browsing ke server manapun.",
  },
  {
    q: "Apa persyaratan minimum untuk menjalankan SIPHAN?",
    a: "SIPHAN dirancang untuk berjalan di hardware standar. Cukup dengan browser Google Chrome versi 90+ dan perangkat dengan RAM minimal 2GB.",
  },
  {
    q: "Apakah SIPHAN bisa dinonaktifkan sementara?",
    a: "Ya. Anda dapat dengan mudah mengaktifkan atau menonaktifkan SIPHAN kapan saja melalui ikon ekstensi di toolbar browser Anda.",
  },
  {
    q: "Apakah SIPHAN tersedia untuk Firefox atau browser lain?",
    a: "Saat ini SIPHAN tersedia untuk Google Chrome. Dukungan untuk Firefox dan browser berbasis Chromium lainnya sedang dalam tahap pengembangan.",
  },
  {
    q: "Bagaimana cara kerja deteksi konten NSFW-nya?",
    a: "SIPHAN menggunakan model AI ringan (<5MB) yang berjalan langsung di browser via WebAssembly. Model menganalisis gambar secara real-time di viewport tanpa koneksi internet.",
  },
  {
    q: "Apakah SIPHAN gratis?",
    a: "Ya, SIPHAN sepenuhnya gratis dan merupakan inisiatif non-profit untuk kesejahteraan digital remaja Indonesia.",
  },
]
