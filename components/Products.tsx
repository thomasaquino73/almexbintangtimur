import {
  CubeIcon,
  WrenchScrewdriverIcon,
  ShieldCheckIcon,
  BoltIcon,
} from "@heroicons/react/24/outline";

const products = [
  {
    title: "Pipa HDPE & Fitting",
    desc: "Kuat, fleksibel, dan tahan tekanan tinggi untuk sistem perpipaan modern.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Pipa PVC & Fitting",
    desc: "Anti karat, ringan, dan tahan lama untuk berbagai aplikasi.",
    icon: CubeIcon,
  },
  {
    title: "Pipa PE Spiral & Corrugated",
    desc: "Solusi drainase dengan sambungan presisi dan daya tahan tinggi.",
    icon: WrenchScrewdriverIcon,
  },
  {
    title: "Pipa Steel & Fitting",
    desc: "Material baja berkualitas untuk kebutuhan industri berat.",
    icon: BoltIcon,
  },
  {
    title: "Pipa Conduit & Fitting",
    desc: "Perlindungan kabel listrik yang aman dan rapi.",
    icon: CubeIcon,
  },
  {
    title: "Pipa PPR & Fitting",
    desc: "Ideal untuk instalasi air panas dan dingin.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Valve",
    desc: "Kontrol aliran fluida dengan presisi tinggi.",
    icon: WrenchScrewdriverIcon,
  },
  {
    title: "Flange",
    desc: "Koneksi pipa yang kuat dan presisi untuk sistem industri.",
    icon: BoltIcon,
  },
];

export default function Products() {
  return (
    <section id="produk" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
            Produk Unggulan Kami
          </h2>
          <p className="mt-4 text-gray-600">
            Menyediakan berbagai kebutuhan pipa dan aksesoris berkualitas tinggi
            untuk proyek skala kecil hingga industri.
          </p>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {products.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* ICON */}
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-blue-900 transition">
                  <Icon className="w-6 h-6 text-blue-900 group-hover:text-white transition" />
                </div>

                {/* TITLE */}
                <h3 className="font-semibold text-lg text-gray-900">
                  {item.title}
                </h3>

                {/* LINE */}
                <div className="w-10 h-1 bg-blue-900 my-4 group-hover:w-16 transition-all" />

                {/* DESC */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}