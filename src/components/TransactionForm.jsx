// TransactionForm.jsx - used for adding AND editing (FR3, FR4, FR5)
import { useState } from 'react';
import { todayInput } from '../utils/format';

const EMPTY = { type: 'expense', amount: '', categoryId: '', source: '', date: todayInput(), note: '' };

export default function TransactionForm({ categories, initial, lockType, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState({ ...EMPTY, ...initial });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const change = (field) => (e) => setValues({ ...values, [field]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await onSubmit(values);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      {!lockType && (
        <div className="seg">
          <button type="button" className={values.type === 'expense' ? 'on' : ''}
            onClick={() => setValues({ ...values, type: 'expense' })}>Expense</button>
          <button type="button" className={values.type === 'income' ? 'on' : ''}
            onClick={() => setValues({ ...values, type: 'income' })}>Income</button>
        </div>
      )}

      <label>Amount (NGN)
        <input className="amount" type="number" min="0" step="0.01" inputMode="decimal" placeholder="0.00"
          value={values.amount} onChange={change('amount')} />
      </label>

      {values.type === 'expense' ? (
        <>
          <label>Category
            <select value={values.categoryId} onChange={change('categoryId')}>
              <option value="">Choose a category</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label>Note (optional)
            <input type="text" placeholder="e.g. lunch at cafeteria" value={values.note} onChange={change('note')} />
          </label>
        </>
      ) : (
        <label>Source
          <input type="text" placeholder="e.g. allowance, salary" value={values.source} onChange={change('source')} />
        </label>
      )}

      <label>Date
        <input type="date" value={values.date} onChange={change('date')} />
      </label>

      {error && <p className="msg error">{error}</p>}
      <div className="row">
        <button type="submit" className="primary" disabled={busy}>{busy ? 'Saving...' : submitLabel}</button>
        {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
