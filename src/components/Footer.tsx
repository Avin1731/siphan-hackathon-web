"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

/** Routes that render their own footer — global footer is hidden on these */
const ROUTES_WITHOUT_FOOTER = ["/dashboard", "/profile"]

export function Footer() {
  const pathname = usePathname()

  if (ROUTES_WITHOUT_FOOTER.includes(pathname)) return null

  return (
    <footer className="border-t border-slate-800 px-6 py-12 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-slate-50">Informasi</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link href="/#tentang" className="hover:text-slate-200 transition-colors">Tentang SIPHAN</Link></li>
              <li><Link href="/#fitur" className="hover:text-slate-200 transition-colors">Fitur</Link></li>
              <li><Link href="/contributors" className="hover:text-slate-200 transition-colors">Kontributor</Link></li>
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-slate-50">Legal</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link href="/privacy" className="hover:text-slate-200 transition-colors">Kebijakan Privasi</Link></li>
              <li><Link href="/terms" className="hover:text-slate-200 transition-colors">Syarat &amp; Ketentuan</Link></li>
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-slate-50">Dukungan</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link href="/#faq" className="hover:text-slate-200 transition-colors">FAQ</Link></li>
              <li><Link href="/install" className="hover:text-slate-200 transition-colors">Unduhan</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          <p>&copy; 2026 SIPHAN. Dikembangkan untuk kesejahteraan digital remaja Indonesia.</p>
        </div>
      </div>
    </footer>
  )
}
