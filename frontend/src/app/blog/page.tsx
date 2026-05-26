"use client";

// ─── Blog ─── freshLIMO v2

const posts = [
  {
    emoji: "🍋",
    title: "5 Manfaat Jeruk Nipis untuk Kesehatan",
    excerpt: "Dari meningkatkan sistem imun hingga mencerahkan kulit secara alami — ini dia 5 manfaat jeruk nipis yang mungkin belum kamu tahu.",
    content: [
      "Jeruk nipis bukan cuma bikin minuman segar. Buah kecil ini punya segudang manfaat kesehatan yang sayang dilewatkan.",
      "1. **Meningkatkan Imunitas** — Vitamin C dalam jeruk nipis membantu memperkuat sistem kekebalan tubuh. Cocok dikonsumsi rutin, apalagi di musim hujan.",
      "2. **Mencerahkan Kulit** — Kandungan antioksidan dan vitamin C membantu mencerahkan kulit dan mengurangi noda hitam. Bisa diminum atau dijadikan masker alami.",
      "3. **Melancarkan Pencernaan** — Air hangat + perasan jeruk nipis di pagi hari membantu detoksifikasi dan melancarkan metabolisme.",
      "4. **Menurunkan Berat Badan** — Asam sitrat dalam jeruk nipis membantu memecah lemak dan meningkatkan metabolisme.",
      "5. **Menyegarkan Napas** — Aroma citrus segar membantu melawan bau mulut dan menyegarkan napas secara alami.",
    ],
    date: "15 Mei 2026",
  },
  {
    emoji: "🍊",
    title: "Cara Memilih Jeruk Manis yang Matang Sempurna",
    excerpt: "Tidak semua jeruk manis itu benar-benar manis. Simak tips memilih jeruk yang juicy dan manis alami.",
    content: [
      "Pernah beli jeruk yang kelihatan bagus tapi rasanya asam? Ini dia tips memilih jeruk manis yang matang sempurna:",
      "1. **Perhatikan Berat** — Jeruk yang matang dan juicy terasa lebih berat dari ukurannya. Bandingkan dengan jeruk lain yang sama besar.",
      "2. **Cek Aroma** — Jeruk manis matang mengeluarkan aroma khas yang harum. Cium bagian ujungnya (tempat tangkai).",
      "3. **Tekstur Kulit** — Kulit jeruk yang halus dan tipis biasanya menandakan daging buah yang tebal dan manis.",
      "4. **Warna** — Jeruk manis matang punya warna oranye merata. Bintik hijau kecil masih wajar, tapi hindari yang terlalu hijau.",
      "5. **Pencet Ringan** — Jeruk yang terlalu keras berarti masih muda. Yang terlalu lembek berarti sudah terlalu matang. Pilih yang kenyal.",
    ],
    date: "10 Mei 2026",
  },
  {
    emoji: "🥛",
    title: "Apa Itu Kefir? Panduan Pemula",
    excerpt: "Minuman probiotik yang lagi naik daun. Apa bedanya dengan yogurt? Bagaimana rasanya? Simak panduan lengkapnya.",
    content: [
      "Kefir adalah minuman fermentasi yang kaya akan probiotik — bakteri baik untuk pencernaan. Berbeda dengan yogurt, kefir mengandung lebih banyak jenis bakteri dan ragi.",
      "**Apa bedanya dengan yogurt?**",
      "Yogurt fermentasinya lebih pendek dan biasanya cuma mengandung beberapa jenis bakteri. Kefir difermentasi lebih lama (12-24 jam) dan bisa mengandung 30+ jenis mikroorganisme baik.",
      "**Seperti apa rasanya?**",
      "Kefir punya rasa asam segar, sedikit berbuih, dan creamy. Kefir citrus freshLIMO punya sentuhan jeruk nipis yang bikin rasanya lebih segar dan gak plain.",
      "**Bagaimana cara minumnya?**",
      "Langsung diminum sebagai minuman segar, dicampur smoothie, atau jadi dressing salad. Yang penting: konsumsi rutin untuk kesehatan pencernaan optimal!",
    ],
    date: "5 Mei 2026",
  },
  {
    emoji: "🍋",
    title: "Resep Limun Lemon Segar Ala freshLIMO",
    excerpt: "Minuman segar yang cocok untuk cuaca panas Depok. Hanya 3 bahan, siap dalam 5 menit!",
    content: [
      "Cuaca Depok lagi panas-panasnya? Cobain resep limun lemon segar ini — simple, sehat, dan bikin melek!",
      "**Bahan-bahan:**",
      "- 2 buah lemon freshLIMO, peras airnya",
      "- 500ml air dingin (bisa sparkling water untuk sensasi beda)",
      "- 2 sdm madu atau gula aren cair",
      "- Es batu secukupnya",
      "- Daun mint (opsional, untuk garnish)",
      "**Cara membuat:**",
      "1. Peras lemon, saring bijinya",
      "2. Campur air perasan lemon dengan air dingin",
      "3. Tambahkan madu/gula aren, aduk rata",
      "4. Sajikan dengan es batu dan daun mint",
      "Selesai! Minuman segar siap dinikmati. Pesan lemon freshLIMO sekarang untuk stok di rumah!",
    ],
    date: "28 April 2026",
  },
];

const WA = "https://wa.me/6281234567890?text=Halo%20freshLIMO!%20Saya%20baca%20blog%20dan%20tertarik%20pesan!";

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto px-5 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-stone-900 mb-3">📝 Blog Citrus</h1>
        <p className="text-stone-500 max-w-xl mx-auto">
          Tips kesehatan, manfaat citrus, resep segar, dan cerita dari Depok.
        </p>
      </div>

      {/* Posts */}
      <div className="space-y-10">
        {posts.map((post) => (
          <article key={post.title} className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6 md:p-8">
              <div className="flex items-start gap-4">
                <span className="text-3xl shrink-0">{post.emoji}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-lg md:text-xl font-bold text-stone-900">{post.title}</h2>
                    <span className="text-xs text-stone-400 shrink-0">{post.date}</span>
                  </div>
                  <p className="text-sm text-stone-500 italic mb-4">{post.excerpt}</p>
                  <div className="text-sm text-stone-600 space-y-2 leading-relaxed">
                    {post.content.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Newsletter */}
      <div className="text-center mt-12 p-8 bg-orange-50 border border-orange-100 rounded-2xl">
        <h3 className="font-bold text-stone-800 text-lg mb-2">🍊 Dapatkan tips citrus mingguan!</h3>
        <p className="text-stone-500 text-sm mb-4">Resep, manfaat kesehatan, dan promo khusus — langsung ke emailmu.</p>
        <form
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          onSubmit={(e) => { e.preventDefault(); alert("Terima kasih sudah berlangganan! 🍊"); }}
        >
          <input
            type="email"
            placeholder="Masukkan email..."
            required
            className="flex-1 px-4 py-2.5 rounded-full border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm rounded-full transition-colors"
          >
            🍊 Langganan
          </button>
        </form>
      </div>
    </div>
  );
}
