"use client";

type Testimony = {
  image: string;
  name: string;
  handle: string;
  date: string;
};

export default function TestimonyRow({
  data,
  reverse = false,
}: {
  data: Testimony[];
  reverse?: boolean;
}) {
  return (
    <div className="relative overflow-hidden">
      {/* gradient kiri */}
      <div className="absolute left-0 top-0 h-full w-20 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none" />

      {/* marquee */}
      <div
        className={`flex min-w-[200%] animate-marquee ${
          reverse ? "animate-marquee-reverse" : ""
        }`}
      >
        {[...data, ...data].map((item, i) => (
          <div
            key={i}
            className="mx-4 w-72 shrink-0 rounded-xl bg-white p-4 shadow
            hover:shadow-lg transition-all duration-300"
          >
            <div className="flex items-center gap-3">
              <img
                src={item.image}
                alt={item.name}
                className="size-11 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-sm">{item.name}</p>
                <span className="text-xs text-slate-500">
                  {item.handle}
                </span>
              </div>
            </div>

            <p className="pt-4 text-sm text-gray-700">
              Radiant made undercutting all of our competitors an absolute
              breeze.
            </p>

            <span className="block pt-3 text-xs text-gray-400">
              {item.date}
            </span>
          </div>
        ))}
      </div>

      {/* gradient kanan */}
      <div className="absolute right-0 top-0 h-full w-20 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none" />
    </div>
  );
}