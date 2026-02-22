"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const installSteps = [
  {
    step: 1,
    title: "Unduh Ekstensi",
    description: "Dapatkan ekstensi SIPHAN dari website resmi",
  },
  {
    step: 2,
    title: "Instal & Aktifkan",
    description: "Masuk ke manager ekstensi browser Anda, nyalakan developer mode, unggah file ZIP, dan aktifkan SIPHAN.",
  },
  {
    step: 3,
    title: "Buat Akun",
    description: "Daftar atau masuk menggunakan akun Google Anda.",
  },
  {
    step: 4,
    title: "Atur Preferensi",
    description: "Sesuaikan tingkat pemblokiran dan preferensi notifikasi.",
  },
  {
    step: 5,
    title: "Mulai Terlindungi",
    description: "Browser Anda kini terlindungi dengan penyaringan konten secara real-time.",
  },
]

const features = [
  "Deteksi konten secara real-time menggunakan AI",
  "Pemblokiran satu klik tanpa memperlambat browser",
  "Kontrol pengguna & log aktivitas",
  "Arsitektur yang mengutamakan privasi",
  "Berjalan di semua situs web utama",
  "Tingkat sensitivitas yang dapat dikonfigurasi",
]

export default function InstallPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 pt-24 pb-20 text-slate-50 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-16 text-center"
        >
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Mulai Menggunakan SIPHAN
          </h1>
          <p className="text-lg text-slate-400">
            Langkah mudah untuk mengamankan pengalaman menjelajah Anda
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="mb-20 space-y-6"
        >
          {installSteps.map((item) => (
            <Card key={item.step} className="border-slate-800 bg-slate-900">
              <CardContent className="flex items-start gap-6 pt-6">
                <div className="flex size-12 flex-shrink-0 items-center justify-center rounded-full bg-slate-800 text-xl font-bold text-slate-50">
                  {item.step}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-slate-400">{item.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        <div className="mb-16">
          <h2 className="mb-8 text-3xl font-bold tracking-tight">Yang Anda Dapatkan</h2>
          <Card className="border-slate-800 bg-slate-900">
            <CardContent className="grid grid-cols-1 gap-4 pt-6 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <Check className="size-5 flex-shrink-0 text-emerald-500" />
                  <span>{feature}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="mb-16">
          <h2 className="mb-8 text-3xl font-bold tracking-tight">Persyaratan Sistem</h2>
          <Card className="border-slate-800 bg-slate-900">
            <CardHeader>
              <CardTitle>Browser yang Didukung</CardTitle>
              <CardDescription className="text-slate-400">
                SIPHAN berjalan di browser modern yang mendukung ekstensi
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-emerald-500" />
                  Chrome 90+
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-emerald-500" />
                  Edge 90+
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-emerald-500" />
                  Brave 1.20+
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-emerald-500" />
                  Opera 76+
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-8 text-center">
          <h3 className="mb-4 text-2xl font-bold">Siap untuk Menginstal?</h3>
          <p className="mb-6 text-slate-400">
            Unduh ekstensi dari Chrome Web Store dan mulai lindungi perangkat Anda sekarang
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a href="/siphan-extension.zip" download="siphan-extension.zip">
              <Button
                size="lg"
                className="gap-2 bg-slate-50 text-slate-950 hover:scale-105 hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] active:scale-95 transition-all duration-200"
              >
                Unduh Ekstensi
              </Button>
            </a>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-slate-700 text-slate-50 hover:bg-slate-800 hover:text-white hover:border-slate-600 transition-colors duration-200"
            >
              <Link href="/">Kembali ke Beranda</Link>
            </Button>
          </div>
        </div>

        <div className="mt-16 rounded-lg border border-slate-800 bg-slate-900 p-8">
          <h3 className="mb-2 text-lg font-semibold">Butuh Bantuan?</h3>
          <p className="mb-4 text-slate-400">
            Jika Anda mengalami masalah saat instalasi, kunjungi pusat dukungan atau hubungi tim kami.
          </p>
          <Button variant="link" className="px-0 text-slate-400 hover:text-slate-200">
            Lihat FAQ &amp; Panduan
          </Button>
        </div>
      </div>
    </main>
  )
}
