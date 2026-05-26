// ─── Tentang ─── freshLIMO v2

const values = [
  { icon: "🌿", title: "Alami", desc: "Kami percaya rasa terbaik datang dari alam. Semua produk tanpa bahan kimia tambahan." },
  { icon: "🤝", title: "Lokal", desc: "Bekerja sama dengan petani Depok. Setiap pembelian mendukung ekonomi lokal." },
  { icon: "⏱️", title: "Segar", desc: "Dipetik pagi, diantar siang. Dalam 24 jam sampai ke meja kamu." },
  { icon: "⭐", title: "Kualitas", desc: "Setiap buah dipilih tangan. Hanya yang terbaik yang sampai ke pelanggan." },
];

const WA = "https://wa.me/6281234567890?text=Halo%20freshLIMO!%20Cerita%20dong%20tentang%20freshLIMO!";

export default function TentangPage() {
  return (
    <div className="max-w-6xl mx-auto px-5 py-12">
      {/* Hero */}
      <div className="text-center mb-12">
        <span className="text-5xl block mb-4">🍊</span>
        <h1 className="text-3xl md:text-4xl font-bold text-stone-900 mb-3">Cerita freshLIMO</h1>
        <p className="text-stone-500 max-w-2xl mx-auto">
          Berawal dari kecintaan pada citrus segar dan keinginan menghadirkan kualitas terbaik 
          untuk masyarakat Depok.
        </p>
      </div>

      {/* Story */}
      <div className="max-w-3xl mx-auto space-y-6 text-stone-600 leading-relaxed mb-16">
        <p>
          <strong className="text-stone-800">freshLIMO</strong> lahir di Depok, Jawa Barat — 
          kota yang dikelilingi oleh petani citrus berbakat. Kami melihat celah: banyak tetangga 
          dan teman yang kesulitan mendapatkan jeruk, lemon, dan kefir berkualitas tanpa harus 
          pergi ke supermarket jauh atau membayar harga mahal.
        </p>
        <p>
          Maka kami memutuskan untuk menjadi jembatan antara petani lokal dan konsumen rumahan. 
          Setiap pagi, tim kami memanen citrus langsung dari kebun mitra. Buah-buah terbaik 
          diseleksi satu per satu, lalu dikemas dengan hati-hati untuk diantar ke rumah-rumah 
          di Depok dan sekitarnya.
        </p>
        <p>
          Hari ini, freshLIMO telah melayani ratusan pelanggan setia — mulai dari ibu rumah tangga, 
          pemilik cafe, hingga mereka yang peduli dengan gaya hidup sehat. Dan kami baru memulai.
        </p>
      </div>

      {/* Values */}
      <h2 className="text-2xl font-bold text-stone-900 text-center mb-8">Nilai Kami</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {values.map((v) => (
          <div key={v.title} className="text-center p-6 bg-white border border-stone-200 rounded-2xl">
            <span className="text-3xl block mb-3">{v.icon}</span>
            <h3 className="font-semibold text-stone-800 mb-1">{v.title}</h3>
            <p className="text-sm text-stone-500">{v.desc}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center p-8 bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-2xl border border-orange-200">
        <h2 className="text-2xl font-bold text-stone-800 mb-3">Mau tahu lebih lanjut?</h2>
        <p className="text-stone-600 text-sm mb-5">Kami senang ngobrol! Chat aja via WhatsApp — tim freshLIMO siap bantu.</p>
        <a
          href={WA}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full transition-colors"
        >
          💬 Ngobrol dengan Kami
        </a>
      </div>
    </div>
  );
}
