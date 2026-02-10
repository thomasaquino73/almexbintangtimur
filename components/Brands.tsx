import MarqueeRow from "./MarqueeRow";
export default function Brands() {
type Brand = {
  name: string;
  image: string;
};

const pipeBrands: Brand[] = [
  { name: "Rucika", image: "/brand/rucika.png" },
  { name: "Pralon", image: "/brand/pralon.png" },
  { name: "Vinilon", image: "/brand/vinilon.png" },
  { name: "Lesso", image: "/brand/lesso.jpeg" },
  { name: "Trillun", image: "/brand/trillun.png" },
  { name: "Alderon", image: "/brand/alderon.png" },
  { name: "SLG", image: "/brand/slg.png" },
];

const electricalBrands: Brand[] = [
  { name: "Schneider", image: "/brand/scheneider.png" },
  { name: "ABB", image: "/brand/abb.png" },
  { name: "Siemens", image: "/brand/siemens.png" },
  { name: "Kabelmetal", image: "/brand/kabelmetal.png" },
  { name: "Kabelindo", image: "/brand/kabelindo.png" },
  { name: "Supreme", image: "/brand/supreme.png" },
  { name: "Eterna", image: "/brand/eterna.png" },
];
  return (
    <section id="brand" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-blue-900">
          Brand yang Kami Distribusikan
        </h2>
        <p className="mt-3 text-gray-600">
          Produk original dari brand terpercaya nasional & internasional
        </p>

        {/* BARIS 1 → KIRI */}
        <div className="mt-16">
          <h3 className="text-lg font-semibold text-blue-900 mb-6">
            Pipa & Fittings
          </h3>
          <MarqueeRow brands={pipeBrands} />
        </div>

        {/* BARIS 2 → KANAN */}
        <div className="mt-20">
          <h3 className="text-lg font-semibold text-blue-900 mb-6">
            Listrik & Elektronik
          </h3>
          <MarqueeRow brands={electricalBrands} reverse />
        </div>
      </div>
    </section>
  );
}