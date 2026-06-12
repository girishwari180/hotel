import { useEffect, useState } from 'react';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1600&q=80',
    title: 'Wake Up Inside The Royal Nest',
    text: 'Rooms, dining, poolside leisure, and play spaces designed for polished comfort.',
  },
  {
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80',
    title: 'Stay Close To Every Luxury',
    text: 'Plan a family weekend, business escape, or celebration without leaving the property.',
  },
  {
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=80',
    title: 'A Resort Rhythm In The City',
    text: 'Swim, dine, rest, and reconnect in spaces shaped for slow, memorable days.',
  },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActive((index) => (index + 1) % slides.length), 3500);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[active];

  return (
    <section className="relative min-h-[520px] overflow-hidden bg-slate-900 text-white">
      <img src={slide.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/86 via-slate-950/45 to-transparent" />
      <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-200">Hotel Management System</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-6xl">{slide.title}</h1>
          <p className="mt-5 text-lg text-slate-100 sm:text-xl">{slide.text}</p>
        </div>
      </div>
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((item, index) => (
          <button
            key={item.title}
            type="button"
            aria-label={`Show slide ${index + 1}`}
            onClick={() => setActive(index)}
            className={`h-2.5 rounded-full transition-all ${active === index ? 'w-8 bg-teal-300' : 'w-2.5 bg-white/70'}`}
          />
        ))}
      </div>
    </section>
  );
}