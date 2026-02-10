import TestimonyRow from "./TestimonyRow";

const testimonials = [
  {
    image:
      "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
    name: "Briar Martin",
    handle: "@neilstellar",
    date: "April 20, 2025",
  },
  {
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
    name: "Avery Johnson",
    handle: "@averywrites",
    date: "May 10, 2025",
  },
  {
    image:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200",
    name: "Jordan Lee",
    handle: "@jordantalks",
    date: "June 5, 2025",
  },
];

export default function Testimony() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-blue-900">
          Apa Kata Mereka
        </h2>
        <p className="text-center text-gray-600 mt-2">
          Testimoni dari klien & partner kami
        </p>

        <div className="mt-16 space-y-10">
          <TestimonyRow data={testimonials} />
          <TestimonyRow data={testimonials} reverse />
        </div>
      </div>
    </section>
  );
}