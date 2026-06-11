import { useState } from 'react';
import { rooms } from '../data.js';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  roomType: '',
  checkIn: '',
  checkOut: '',
  guests: '1',
};

export function validateBooking(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Name is required';
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Valid email is required';
  if (!/^[0-9]{10}$/.test(values.phone)) errors.phone = 'Enter a 10 digit phone number';
  if (!values.roomType) errors.roomType = 'Select a room type';
  if (!values.checkIn) errors.checkIn = 'Check-in date is required';
  if (!values.checkOut) errors.checkOut = 'Check-out date is required';
  if (values.checkIn && values.checkOut && values.checkOut <= values.checkIn) errors.checkOut = 'Check-out must be after check-in';
  if (Number(values.guests) < 1) errors.guests = 'Guests must be at least 1';
  return errors;
}

export default function BookingForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateBooking(form);
    setErrors(nextErrors);
    setSuccess('');

    if (Object.keys(nextErrors).length === 0) {
      setSuccess(`Booking confirmed for ${form.name}. Our team will contact you shortly.`);
      setForm(initialForm);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {success && <div className="rounded-md bg-emerald-50 p-3 text-sm font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">{success}</div>}
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name" name="name" value={form.name} onChange={updateField} error={errors.name} />
        <Field label="Email" name="email" value={form.email} onChange={updateField} error={errors.email} />
        <Field label="Phone" name="phone" value={form.phone} onChange={updateField} error={errors.phone} />
        <label className="grid gap-1 text-sm font-medium text-slate-700 dark:text-slate-200">
          Room Type
          <select name="roomType" value={form.roomType} onChange={updateField} className="rounded-md border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950">
            <option value="">Select room</option>
            {rooms.map((room) => (
              <option key={room.id} value={room.type}>
                {room.type}
              </option>
            ))}
          </select>
          {errors.roomType && <span className="text-xs text-rose-600">{errors.roomType}</span>}
        </label>
        <Field label="Check-In" name="checkIn" type="date" value={form.checkIn} onChange={updateField} error={errors.checkIn} />
        <Field label="Check-Out" name="checkOut" type="date" value={form.checkOut} onChange={updateField} error={errors.checkOut} />
        <Field label="Guests" name="guests" type="number" min="1" value={form.guests} onChange={updateField} error={errors.guests} />
      </div>
      <button type="submit" className="rounded-md bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950">
        Confirm Booking
      </button>
    </form>
  );
}

function Field({ label, error, ...props }) {
  return (
    <label className="grid gap-1 text-sm font-medium text-slate-700 dark:text-slate-200">
      {label}
      <input className="rounded-md border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950" {...props} />
      {error && <span className="text-xs text-rose-600">{error}</span>}
    </label>
  );
}