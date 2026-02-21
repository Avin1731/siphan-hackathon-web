# SIPHAN Project Recap

## Executive Summary
SIPHAN (Sistem Pengendali Hawa Nafsu) adalah inisiatif harm reduction untuk kesejahteraan digital remaja. Produk ini hadir sebagai ekstensi browser yang mendeteksi konten NSFW secara real-time dengan pemrosesan 100% lokal, menjaga privasi pengguna tanpa mengirim data ke server.

## Tech Stack
- Next.js 16 (App Router, Route Handlers)
- React 19 + TypeScript
- Tailwind CSS 4
- Shadcn UI (Button, Card, Table, Badge)
- Lucide React (ikon)

## Arsitektur Proyek
Struktur utama:
- src/app: rute aplikasi (landing, login, dashboard, install, placeholder pages)
- src/app/api: Route Handlers internal (API lokal)
- src/components: komponen UI reusable (Header, StatsOverview, HistoryTable)
- src/services: API client dan service layer
- src/lib: konfigurasi API dan utilitas
- src/types: tipe data domain dan API

Komponen UI utama:
- Header: navigasi sticky dengan glassmorphism
- Landing page: hero, features grid, highlight section, support CTA, footer
- Dashboard: stats overview, history table, loading states
- Placeholder pages: about, privacy, terms, FAQ

## Spesifikasi API Internal (Route Handlers)
1) GET /api/v1/dashboard/stats
- Response:
  - totalBlocked (number)
  - blockedToday (number)
  - blockedThisWeek (number)
  - protectionStatus (string)

2) GET /api/v1/dashboard/logs?limit=&offset=
- Response:
  - logs: array of { id, url, timestamp, category, action }
  - total (number)
  - limit (number)
  - offset (number)

3) POST /api/v1/auth/google
- Request body:
  - token (string)
- Response:
  - accessToken (string)
  - user: { id, name, email }

## Next Action Plan
1) Integrasi model AI lokal via Web Workers (TensorFlow.js) untuk deteksi real-time tanpa mengganggu UI.
2) Penyesuaian backend asli (Auth, Logs, Stats) dan migrasi dari data statis ke data real production.
3) Implementasi analytics lokal yang dapat diekspor secara privat dan aman.
4) UX polish: skeleton loaders di dashboard, empty states, dan error toasts.
5) Hardening keamanan: rate limiting untuk route handlers dan validasi input terstruktur.
