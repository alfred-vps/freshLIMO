// ─── Produk ─── freshLIMO v2

const products = [
  {
    emoji: "🍊",
    name: "Jeruk Manis",
    tagline: "Manis alami, tanpa biji",
    desc: "Jeruk manis pilihan dari petani Depok. Dipanen saat matang optimal, manis alami tanpa pemanis. Cocok untuk jus segar, bekal buah, atau dimakan langsung.",
    features: ["Tanpa biji", "Kadar air tinggi", "Vitamin C alami", "Dipetik pagi hari"],
    price: "Rp25.000",
    unit: "/kg",
    min: "Min. 2 kg",
    badge: "🌟 Terlaris",
  },
  {
    emoji: "🍋",
    name: "Jeruk Nipis",
    tagline: "Aroma segar, asam alami",
    desc: "Jeruk nipis segar dengan aroma khas. Cocok untuk es teh, sambal, masakan, atau perawatan wajah alami. Ukuran besar dan berair.",
    features: ["Aroma kuat", "Biji sedikit", "Kaya antioksidan", "Ukuran besar"],
    price: "Rp15.000",
    unit: "/kg",
    min: "Min. 1 kg",
    badge: "🌿 Segar",
  },
  {
    emoji: "🍋",
    name: "Lemon Premium",
    tagline: "Kuning segar, kaya vitamin C",
    desc: "Lemon impor kualitas premium. Kuning cerah, asam segar, cocok untuk infused water, dressing salad, limun segar, atau bahan kue.",
    features: ["Kualitas premium", "Kulit tipis", "Juicy", "Non-pestisida"],
    price: "Rp30.000",
    unit: "/kg",
    min: "Min. 1 kg",
    badge: "🏆 Premium",
  },
  {
    emoji: "🥛",
    name: "Kefir Citrus",
    tagline: "Probiotik alami dari Depok",
    desc: "Kefir fermentasi citrus — perpaduan unik probiotik dengan sentuhan segar jeruk nipis. Bikin pencernaan sehat, rasanya enak!",
    features: ["Probiotik aktif", "Fermentasi alami", "Rasa citrus segar", "Tanpa pengawet"],
    price: "Rp20.000",
    unit: "/botol (500ml)",
    min: "Min. 2 botol",
    badge: "💚 Sehat",
  },
];

const WA = "https://wa.me/6281234567890?text=Halo%20freshLIMO!%20Saya%20tertarik%20dengan%20produk...";

export default function ProdukPage() {
  return (
    <div className="max-w-6xl mx-auto px-5 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-stone-900 mb-3">🍊 Katalog Produk</h1>
        <p className="text-stone-500 max-w-xl mx-auto">
          Semua produk freshLIMO segar alami, langsung dari petani Depok. 
          Pesan via WhatsApp dan kami antar ke rumahmu.
        </p>
      </div>

      {/* Product cards */}
      <div className="space-y-8">
        {products.map((p) => (
          <div
            key={p.name}
            className="bg-white border border-stone-200 rounded-2xl p-6 md:p-8 hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col md:flex-row gap-6">
              {/* Emoji / icon */}
              <div className="text-5xl md:text-6xl shrink-0 text-center md:text-left">{p.emoji}</div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-xl font-bold text-stone-900">{p.name}</h2>
                      <span className="text-[11px] font-semibold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">
                        {p.badge}
                      </span>
                    </div>
                    <p className="text-orange-500 font-medium text-sm">{p.tagline}</p>
                  </div>
                </div>
                <p className="text-stone-600 text-sm mt-3 leading-relaxed">{p.desc}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {p.features.map((f) => (
                    <span key={f} className="text-xs text-stone-500 bg-stone-50 border border-stone-200 px-2.5 py-1 rounded-full">
                      ✓ {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Price + CTA */}
              <div className="md:text-right shrink-0 flex flex-row md:flex-col items-center md:items-end gap-4 md:gap-2">
                <div>
                  <p className="text-2xl font-bold text-stone-900">{p.price}</p>
                  <p className="text-xs text-stone-400">{p.unit}</p>
                  <p className="text-xs text-stone-400 mt-0.5">{p.min}</p>
                </div>
                <a
                  href={`${WA.replace('...', `Saya%20tertarik%20dengan%20${encodeURIComponent(p.name)}!`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white font-semibold text-sm rounded-full transition-colors whitespace-nowrap"
                >
                  💬 Pesan
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer CTA */}
      <div className="text-center mt-12 p-8 bg-orange-50 border border-orange-100 rounded-2xl">
        <h3 className="font-bold text-stone-800 text-lg mb-2">Butuh bantuan pilih produk?</h3>
        <p className="text-stone-500 text-sm mb-4">Chat kami di WhatsApp, kami siap merekomendasikan yang terbaik untukmu!</p>
        <a
          href={WA}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full transition-colors"
        >
          💬 Tanya via WhatsApp
        </a>
      </div>
    </div>
  );
}
