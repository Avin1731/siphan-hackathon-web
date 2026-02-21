import Link from "next/link"

export default function PrivacyPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 pt-32 pb-20 text-slate-300 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Kebijakan Privasi SIPHAN</h1>
        <p className="text-sm text-slate-500">Terakhir diperbarui: Februari 2026</p>
      </div>

      <p>
        SIPHAN menghargai dan berkomitmen untuk melindungi privasi setiap pengguna. Dokumen ini
        menjelaskan bagaimana kami menangani data Anda. Proyek ini dibangun dalam rangka{" "}
        <span className="text-slate-200 font-semibold">Refactory Hackathon Campus Roadshow</span>{" "}
        sebagai inisiatif non-profit untuk kesejahteraan digital remaja Indonesia.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">1. Pemrosesan AI Lokal</h2>
        <p>
          Semua deteksi gambar menggunakan model AI dilakukan secara lokal di perangkat Anda
          (<span className="text-slate-200">Client-Side</span>). Kami tidak mengunggah, menyimpan,
          atau menyebarkan gambar pribadi Anda ke server mana pun. Model kecerdasan buatan berjalan
          sepenuhnya di dalam browser melalui WebAssembly, tanpa perlu koneksi ke server eksternal
          untuk setiap keputusan penyaringan.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">2. Data Akun (Google OAuth)</h2>
        <p>
          Saat Anda masuk menggunakan Google, informasi dasar akun Anda — seperti nama tampilan,
          alamat email, dan foto profil — diperoleh dari Google OAuth 2.0 dan disimpan secara lokal
          di browser Anda (<span className="text-slate-200">Local Storage</span>) semata-mata untuk
          keperluan tampilan dashboard pengguna. Data ini tidak pernah dikirimkan atau disimpan di
          server SIPHAN mana pun.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">3. Tidak Ada Pelacakan</h2>
        <p>
          SIPHAN tidak menggunakan cookie pelacak, analytics pihak ketiga, atau mekanisme
          pengumpulan data apa pun. Riwayat penjelajahan dan aktivitas pemblokiran Anda sepenuhnya
          bersifat privat dan hanya tersimpan lokal di perangkat Anda.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">4. Perubahan Kebijakan</h2>
        <p>
          Kami dapat memperbarui kebijakan ini sewaktu-waktu. Perubahan signifikan akan diumumkan
          melalui halaman ini. Dengan terus menggunakan SIPHAN, Anda menyetujui kebijakan yang
          berlaku saat itu.
        </p>
      </section>

      <div className="border-t border-slate-800 pt-6 text-sm text-slate-500">
        Kembali ke{" "}
        <Link href="/" className="text-slate-400 hover:text-slate-200 transition-colors underline underline-offset-2">
          Beranda
        </Link>
        {" "}atau lihat{" "}
        <Link href="/terms" className="text-slate-400 hover:text-slate-200 transition-colors underline underline-offset-2">
          Syarat &amp; Ketentuan
        </Link>.
      </div>
    </main>
  )
}
