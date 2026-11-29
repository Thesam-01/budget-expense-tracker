// format.js - small helpers for money and dates

export const naira = (n) =>
  new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(n || 0);

const pad = (n) => String(n).padStart(2, '0');

// "2026-11" for a Date
export const monthKey = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1);

export const currentMonth = () => monthKey(new Date());

// "2026-11-29" for the date input box
export const dateInput = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());

export const todayInput = () => dateInput(new Date());
