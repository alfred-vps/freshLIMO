"use client";

// ─── Halaman Utama (Beranda) ───

const products = [
  {
    emoji: "🍊",
    name: "Jeruk Manis",
    desc: "Manis alami, juicy, tanpa biji. Cocok untuk jus atau dimakan langsung.",
    price: "Mulai Rp25.000/kg",
    badge: "Terlaris",
  },
  {
    emoji: "🍋",
    name: "Jeruk Nipis",
    desc: "Aroma segar, asam alami. Untuk minuman, masak, atau perawatan kulit.",
    price: "Mulai Rp15.000/kg",
    badge: "Segar",
  },
  {
    emoji: "🍋",
    name: "Lemon",
    desc: "Impor kualitas premium. Kuning segar, tart, kaya vitamin C.",
    price: "Mulai Rp30.000/kg",
    badge: "Premium",
  },
  {
    emoji: "🥛",
    name: "Kefir",
    desc: "Probiotik alami, fermentasi citrus. Baik untuk pencernaan.",
    price: "Mulai Rp20.000/botol",
    badge: "Sehat",
  },
];

const benefits = [
  { icon: "🌿", title: "Tanpa Kimia", desc: "Buah segar alami, langsung dari petani tanpa bahan kimia" },
  { icon: "🚚", title: "Antar 24 Jam", desc: "Dipetik hari ini, diantar ke rumahmu besok pagi" },
  { icon: "💚", title: "Kualitas Terjaga", desc: "Dipilih tangan, hanya yang terbaik sampai ke kamu" },
  { icon: "🏠", title: "Lokal Depok", desc: "Dukung petani lokal, kurangi jejak karbon" },
];

const testimonials = [
  { text: "Jeruknya manis banget, anak-anak jadi suka minum jus tiap hari. Langganan tetap sekarang!", name: "Sari W., Beji" },
  { text: "Lemonnya segar, cocok untuk minuman cafe. Pengiriman selalu tepat waktu.", name: "Ahmad R., Pancoran Mas" },
  { text: "Kefir citrusnya unik! Gak pernah nemu sebelumnya. Sekarang jadi stok wajib di kulkas.", name: "Dina P., Cimanggis" },
];

const blogPosts = [
  { emoji: "🍊", title: "5 Manfaat Jeruk Nipis untuk Kesehatan", desc: "Dari meningkatkan imun hingga mencerahkan kulit — ini dia manfaat jeruk nipis yang jarang diketahui." },
  { emoji: "🍋", title: "Cara Memilih Lemon yang Matang Sempurna", desc: "Tips praktis memilih lemon yang juicy dan segar di pasar tradisional maupun supermarket." },
  { emoji: "🥛", title: "Apa Itu Kefir? Panduan Pemula", desc: "Kenalan dengan minuman probiotik ini — manfaat, rasa, dan cara mengonsumsinya." },
];

const WA = "https://wa.me/6281234567890?text=Halo%20freshLIMO!%20Saya%20mau%20pesan...";
const WA_ORDER = "https://wa.me/6281234567890?text=Halo%20freshLIMO!%20Saya%20mau%20pesan%20jeruk%20segar.%20Bisa%20bantu%3F";

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="bg-gradient-to-b from-orange-50 via-orange-50/50 to-white">
        <div className="max-w-6xl mx-auto px-5 pt-20 pb-16 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-orange-600 bg-orange-100 rounded-full mb-6">
            📍 Langsung dari Depok
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-stone-900 leading-tight mb-4">
            Citrus Segar,<br />
            <span className="text-orange-500">Langsung dari Depok</span>
          </h1>
          <p className="max-w-2xl mx-auto text-stone-600 text-lg mb-8">
            Jeruk manis, jeruk nipis, lemon &amp; kefir — segar alami, tanpa bahan kimia.
            Dipetik hari ini, diantar ke rumahmu besok pagi.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={WA_ORDER}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full transition-colors"
            >
              💬 Pesan Sekarang via WhatsApp
            </a>
            <a
              href="/produk/"
              className="px-6 py-3 border-2 border-orange-300 text-orange-600 hover:bg-orange-50 font-semibold rounded-full transition-colors"
            >
              Lihat Produk →
            </a>
          </div>
          <p className="text-sm text-stone-400 mt-4">✨ Gratis ongkir area Depok untuk pembelian pertama</p>
        </div>
      </section>

      {/* ─── FEATURED PRODUCTS ─── */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-orange-500 uppercase tracking-wider">Produk Unggulan</span>
            <h2 className="text-3xl font-bold text-stone-900 mt-2">Pilih Citrus Favoritmu</h2>
            <p className="text-stone-500 mt-2">Semua produk segar, langsung dari petani Depok.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <div key={p.name} className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <span className="text-4xl block mb-3">{p.emoji}</span>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-bold text-stone-900">{p.name}</h3>
                  <span className="text-[10px] font-semibold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">{p.badge}</span>
                </div>
                <p className="text-sm text-stone-500 mb-3">{p.desc}</p>
                <p className="text-sm font-semibold text-stone-700">{p.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY ─── */}
      <section className="py-16 bg-orange-50/50">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-orange-500 uppercase tracking-wider">Kenapa freshLIMO?</span>
            <h2 className="text-3xl font-bold text-stone-900 mt-2">Segar, Sehat, Terpercaya</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="text-center p-6">
                <span className="text-3xl block mb-3">{b.icon}</span>
                <h3 className="font-semibold text-stone-800 mb-1">{b.title}</h3>
                <p className="text-sm text-stone-500">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-orange-500 uppercase tracking-wider">Kata Mereka</span>
            <h2 className="text-3xl font-bold text-stone-900 mt-2">Apa Kata Pelanggan?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-orange-50/50 border border-orange-100 rounded-2xl p-6">
                <p className="text-stone-600 text-sm mb-4 leading-relaxed italic">"{t.text}"</p>
                <p className="text-sm font-semibold text-stone-800">— {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BLOG PREVIEW ─── */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-orange-500 uppercase tracking-wider">Blog</span>
            <h2 className="text-3xl font-bold text-stone-900 mt-2">Tips & Cerita Citrus</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <a key={post.title} href="/blog/" className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-md transition-shadow">
                <span className="text-2xl block mb-3">{post.emoji}</span>
                <h3 className="font-semibold text-stone-800 mb-2">{post.title}</h3>
                <p className="text-sm text-stone-500">{post.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── NEWSLETTER ─── */}
      <section className="py-16 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
        <div className="max-w-2xl mx-auto px-5 text-center">
          <h2 className="text-3xl font-bold mb-3">Dapatkan Citrus Segar Setiap Minggu</h2>
          <p className="text-orange-100 mb-6">Langganan newsletter dan dapatkan diskon <strong>FRESH10</strong> untuk pesanan pertamamu!</p>
          <form
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            onSubmit={(e) => { e.preventDefault(); alert("Terima kasih! Kami akan mengirimkan info citrus segar ke emailmu. 🍊"); }}
          >
            <input
              type="email"
              placeholder="Masukkan email kamu..."
              required
              className="flex-1 px-4 py-3 rounded-full text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-white text-orange-600 font-semibold rounded-full hover:bg-orange-50 transition-colors"
            >
              🍊 Dapatkan FRESH10
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
