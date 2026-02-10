import Navbar from "@/components/Navbar";

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-[#0B1220] text-white">
      {/* BACKGROUND SVG */}
      <svg
        className="absolute inset-0 -z-10 size-full"
        viewBox="0 0 1440 720"
        fill="none"
      >
        <circle cx="720" cy="360" r="300" stroke="#1D293D" opacity=".6" />
        <circle cx="80" cy="80" r="200" stroke="#1D293D" opacity=".6" />
      </svg>

      <Navbar />

      <section className="max-w-7xl mx-auto px-6 md:px-16 py-28 flex flex-col md:flex-row items-center gap-16">
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            Supplier Pipa & Material Industri Terpercaya
          </h2>

          <p className="mt-6 text-gray-300">
            <span className="font-bold">PT. Almex Bintang Timur</span> merupakan Distributor di bidang perpipaan,
            menyediakan produk dan solusi lengkap sistem perpipaan, untuk
            berbagai kebutuhan pada instalasi pipa air bersih, instalasi pipa
            air limbah, instalasi pipa pelindung kabel listrik / telekomunikasi,
            instalasi pipa minyak & gas, instalasi pipa ac / pendingin, dan
            instalasi pipa lainnya.
          </p>

          <div className="flex gap-4 mt-10">
            <a
              href="#produk"
              className="bg-white text-black px-6 py-3 rounded-md font-semibold"
            >
              Lihat Produk
            </a>
            <a
              href="/request-quotation"
              className="border border-white px-6 py-3 rounded-md"
            >
              Request Quotation
            </a>
          </div>
        </div>

        <img src="/produk/pipa-home.png" alt="Hero" className="max-w-sm" />
      </section>
    </div>
  );
}
