"use client";

import { useState } from "react";
import "./globals.css";

const NAV = [
  { href: "/", label: "Beranda" },
  { href: "/produk/", label: "Produk" },
  { href: "/tentang/", label: "Tentang" },
  { href: "/blog/", label: "Blog" },
  { href: "/kontak/", label: "Kontak" },
];

const WA =
  "https://wa.me/6281234567890?text=Halo%20freshLIMO!%20Saya%20mau%20pesan...";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <html lang="id">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🍊</text></svg>"
        />
      </head>
      <body className="min-h-screen bg-white text-stone-800 antialiased">
        {/* ─── NAVBAR ─── */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-stone-200 h-[72px]">
          <div className="max-w-6xl mx-auto px-5 h-full flex items-center justify-between">
            <a href="/" className="flex items-center gap-2 text-xl font-bold text-orange-600">
              <span>🍊</span>
              <span>freshLIMO <span className="text-sm font-normal text-stone-400 hidden sm:inline">— Segar Alami Depok</span></span>
            </a>

            {/* Desktop menu */}
            <div className="hidden md:flex items-center gap-1">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  className="px-3 py-2 text-sm text-stone-600 hover:text-orange-600 rounded-lg hover:bg-orange-50 transition-colors"
                >
                  {n.label}
                </a>
              ))}
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 px-4 py-2 text-sm font-semibold text-white bg-green-500 hover:bg-green-600 rounded-full transition-colors"
              >
                💬 WhatsApp
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg text-stone-500 hover:bg-stone-100"
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile overlay + menu */}
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-40 bg-black/20 md:hidden" onClick={() => setMenuOpen(false)} />
              <div className="absolute top-[72px] left-0 right-0 z-50 bg-white border-b border-stone-200 shadow-lg md:hidden">
                <div className="p-4 space-y-1">
                  {NAV.map((n) => (
                    <a
                      key={n.href}
                      href={n.href}
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-3 text-stone-700 hover:text-orange-600 hover:bg-orange-50 rounded-xl transition-colors"
                    >
                      {n.label}
                    </a>
                  ))}
                  <a
                    href={WA}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-3 text-center font-semibold text-white bg-green-500 hover:bg-green-600 rounded-xl transition-colors mt-2"
                  >
                    💬 Pesan via WhatsApp
                  </a>
                </div>
              </div>
            </>
          )}
        </nav>

        {/* Page content */}
        <main className="pt-[72px]">{children}</main>

        {/* ─── FOOTER ─── */}
        <footer className="bg-stone-900 text-stone-400 py-12">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-white font-semibold mb-3">🍊 freshLIMO</h3>
                <p className="text-sm leading-relaxed">
                  Supplier citrus segar asli Depok. Jeruk manis, jeruk nipis, lemon & kefir.
                  Segar alami, tanpa bahan kimia.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-3">Navigasi</h3>
                <div className="space-y-2 text-sm">
                  {NAV.map((n) => (
                    <a key={n.href} href={n.href} className="block hover:text-orange-400 transition-colors">
                      {n.label}
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-3">Kontak</h3>
                <div className="space-y-2 text-sm">
                  <p>📍 Depok, Jawa Barat</p>
                  <a href={WA} target="_blank" rel="noopener noreferrer" className="block text-green-400 hover:text-green-300">
                    💬 0812-3456-7890
                  </a>
                  <p>✉️ hello@freshlimo.id</p>
                </div>
              </div>
            </div>
            <div className="border-t border-stone-700 mt-8 pt-8 text-center text-sm text-stone-500">
              © {new Date().getFullYear()} freshLIMO. Segar Alami Depok.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
