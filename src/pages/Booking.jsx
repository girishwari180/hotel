import BookingForm from '../components/BookingForm.jsx';

export default function Booking() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-950 dark:text-white">Book Your Stay</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">Complete the booking request and the reservation desk will confirm availability.</p>
      <div className="mt-6">
        <BookingForm />
      </div>
    </section>
  );
}