import { useRef, useState } from 'react';

export default function ContactForm() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const [submitted, setSubmitted] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const name = nameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    const message = messageRef.current.value.trim();

    if (!name || !email || !message) {
      setSubmitted('Please complete all fields before sending feedback.');
      return;
    }

    setSubmitted(`Thank you, ${name}. Your feedback has been received.`);
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {submitted && <p className="rounded-md bg-teal-50 p-3 text-sm font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-200">{submitted}</p>}
      <label className="grid gap-1 text-sm font-medium text-slate-700 dark:text-slate-200">
        Name
        <input ref={nameRef} className="rounded-md border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
      </label>
      <label className="grid gap-1 text-sm font-medium text-slate-700 dark:text-slate-200">
        Email
        <input ref={emailRef} type="email" className="rounded-md border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
      </label>
      <label className="grid gap-1 text-sm font-medium text-slate-700 dark:text-slate-200">
        Feedback
        <textarea ref={messageRef} rows="5" className="rounded-md border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
      </label>
      <button type="submit" className="rounded-md bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950">
        Send Feedback
      </button>
    </form>
  );
}