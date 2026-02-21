# SIPHAN — Sistem Cerdas Pemantauan Konten (Harm Reduction)

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js\&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss\&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript\&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

**Dibangun untuk Refactory Hackathon Campus Roadshow**

</div>

---

## 🚀 Ringkasan Proyek

**SIPHAN** adalah solusi digital komprehensif yang dirancang untuk menjaga kesejahteraan remaja Indonesia di dunia maya. Proyek ini dibangun dalam rangka **Refactory Hackathon Campus Roadshow**.

SIPHAN mengintegrasikan **Web Dashboard interaktif** dengan **Ekstensi Browser Chrome bertenaga AI** untuk mendeteksi dan memblokir konten NSFW secara *real-time* langsung di sisi klien (**Client-Side AI**). Semua pemrosesan dilakukan 100% lokal di perangkat pengguna — tidak ada data yang dikirim ke server manapun.

---

## 🛠️ Tech Stack

| Lapisan | Teknologi |
|---|---|
| **Framework Frontend** | Next.js 15 (App Router, Turbopack) |
| **Styling & UI** | Tailwind CSS v4, shadcn/ui |
| **Animasi** | Framer Motion |
| **Autentikasi** | Google OAuth 2.0 (Client-side via `@react-oauth/google`) |
| **AI Engine** *(Planned)* | TensorFlow.js — NSFWJS via Web Worker |
| **Language** | TypeScript 5 |

---

## ⚙️ Persyaratan Sistem

- **Node.js** versi `18.17` atau lebih baru
- **Akun Google Cloud Console** — untuk mendapatkan OAuth Client ID

---

## 💻 Cara Instalasi & Penggunaan

### 1. Clone Repository

```bash
git clone [URL_REPO_ANDA]
cd siphan-web
```

### 2. Install Dependensi

```bash
npm install
# atau menggunakan pnpm
pnpm install
```

### 3. Konfigurasi Environment

Buat file `.env.local` di root direktori dan tambahkan Client ID Google Anda:

```env
NEXT_PUBLIC_GOOGLE_CLIENT_ID=masukkan_client_id_google_anda_disini
```

> **Catatan:** Pastikan `http://localhost:3000` telah di-whitelist di Google Cloud Console pada bagian **Authorized JavaScript origins**.

### 4. Jalankan Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

---

## 📁 Struktur Proyek

```
src/
├── app/                  # Next.js App Router pages
│   ├── page.tsx          # Landing page
│   ├── dashboard/        # User dashboard
│   ├── login/            # Login page (Google OAuth)
│   ├── profile/          # User profile management
│   ├── contributors/     # Team page
│   └── api/              # Route Handlers
├── components/           # Reusable UI components
├── constants/            # Static data & configuration
│   ├── navigation.ts     # Nav links (single source of truth)
│   ├── faq.ts            # FAQ content
│   └── team.ts           # Team member data
└── hooks/                # Custom React hooks
```

---

## 👥 Tim Kontributor

| Peran | GitHub |
|---|---|
| DevOps & Product Manager | [@NaelSucksAtCoding](https://github.com/NaelSucksAtCoding) |
| Extension & AI Engineer | [@Ahsanifadhli](https://github.com/Ahsanifadhli) |
| Frontend Engineer | [@Avin1731](https://github.com/Avin1731) |
| Back-End & Data Engineer | [@daffaadz](https://github.com/daffaadz) |

---

## 📄 Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE).

© 2026 SIPHAN — Dikembangkan untuk kesejahteraan digital remaja Indonesia.
