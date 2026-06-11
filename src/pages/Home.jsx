import HeroSlider from '../components/HeroSlider.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import { services } from '../data.js';

export default function Home() {
  return (
    <>
      <HeroSlider />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-950 dark:text-white">Welcome to The Royal Nest</h2>
          <p className="mt-3 text-lg leading-8 text-slate-600 dark:text-slate-300">
            A modern hotel management experience where guests can explore rooms, discover dining, plan recreation, and complete bookings from one responsive interface.
          </p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </section>
    </>
  );
}