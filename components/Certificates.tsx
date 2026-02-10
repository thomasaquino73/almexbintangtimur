export default function Certificates() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold text-blue-900">
            Sertifikasi & Legalitas
          </h2>
          <p className="mt-4 text-gray-600">
            Produk kami telah memenuhi standar nasional dan internasional
            sebagai jaminan mutu dan keamanan.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="h-32 bg-white shadow rounded" />
          <div className="h-32 bg-white shadow rounded" />
        </div>
      </div>
    </section>
  );
}