import Link from "next/link"

export default function TermsPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 pt-32 pb-20 text-slate-300 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Syarat dan Ketentuan Layanan</h1>
        <p className="text-sm text-slate-500">Terakhir diperbarui: Februari 2026</p>
      </div>

      <p>
        Dengan menggunakan ekstensi dan layanan SIPHAN, Anda menyetujui syarat dan ketentuan
        berikut. Harap baca dengan seksama sebelum menggunakan layanan ini.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">1. Penggunaan Layanan</h2>
        <p>
          Pengguna setuju untuk menggunakan ekstensi SIPHAN dengan bijak dan bertanggung jawab.
          SIPHAN dirancang sebagai alat <span className="text-slate-200">harm reduction</span> untuk
          membantu pengguna mengelola kebiasaan menjelajah secara digital. Layanan ini tidak boleh
          digunakan untuk tujuan yang melanggar hukum atau merugikan pihak lain.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">2. Batasan Tanggung Jawab</h2>
        <p>
          SIPHAN merupakan proyek{" "}
          <span className="text-slate-200 font-semibold">purwarupa (prototype)</span> yang dibangun
          dalam rangka Refactory Hackathon Campus Roadshow. Oleh karena itu, layanan ini disediakan
          &quot;apa adanya&quot; (<span className="text-slate-200">as is</span>) tanpa jaminan akurasi
          deteksi 100%. Tim pengembang tidak bertanggung jawab atas kerugian, ketidaknyamanan, atau
          konten yang lolos dari sistem pemblokiran selama penggunaan layanan ini.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">3. Kekayaan Intelektual</h2>
        <p>
          Seluruh kode sumber, desain, dan aset visual SIPHAN merupakan karya tim pengembang.
          Proyek ini bersifat open-source dan dapat digunakan sesuai lisensi yang berlaku.
          Nama "SIPHAN" dan identitas visual terkait adalah milik tim pengembang.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">4. Perubahan Syarat</h2>
        <p>
          Kami berhak mengubah syarat dan ketentuan ini kapan saja. Perubahan akan berlaku efektif
          segera setelah dipublikasikan di halaman ini. Penggunaan berkelanjutan atas layanan
          dianggap sebagai persetujuan terhadap syarat yang diperbarui.
        </p>
      </section>

      <div className="border-t border-slate-800 pt-6 text-sm text-slate-500">
        Kembali ke{" "}
        <Link href="/" className="text-slate-400 hover:text-slate-200 transition-colors underline underline-offset-2">
          Beranda
        </Link>
        {" "}atau lihat{" "}
        <Link href="/privacy" className="text-slate-400 hover:text-slate-200 transition-colors underline underline-offset-2">
          Kebijakan Privasi
        </Link>.
      </div>
    </main>
  )
}

