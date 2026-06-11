import ContactForm from '../components/ContactForm.jsx';

export default function Contact() {
  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-950 dark:text-white">Contact</h1>
        <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">Reach the guest relations team for feedback, stay support, or special arrangements.</p>
        <div className="mt-6 rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="font-semibold text-slate-950 dark:text-white">Front Desk</p>
          <p className="mt-2 text-slate-600 dark:text-slate-300">+91 98765 43210</p>
          <p className="text-slate-600 dark:text-slate-300">hello@royalnest.example</p>
        </div>
      </div>
      <ContactForm />
    </section>
  );
}