// HistoryPage.jsx - list, filter, edit and delete (FR5, FR9)
import { useState } from 'react';
import TransactionForm from '../components/TransactionForm';
import { updateTransaction, deleteTransaction } from '../services/transactionService';
import { naira, dateInput } from '../utils/format';

export default function HistoryPage({ uid, data }) {
  const { transactions, categories } = data;
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [type, setType] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [notice, setNotice] = useState('');

  const names = Object.fromEntries(categories.map((c) => [c.id, c.name]));

  const shown = transactions
    .filter((t) => t.date)
    .filter((t) => !type || t.type === type)
    .filter((t) => !categoryId || t.categoryId === categoryId)
    .filter((t) => !from || dateInput(t.date.toDate()) >= from)
    .filter((t) => !to || dateInput(t.date.toDate()) <= to)
    .sort((a, b) => b.date.toMillis() - a.date.toMillis());

  async function handleDelete(id) {
    if (!window.confirm('Delete this transaction?')) return;
    await deleteTransaction(uid, id);
  }

  async function handleUpdate(id, values) {
    await updateTransaction(uid, id, values);
    setEditingId(null);
    setNotice('Changes saved.');
  }

  const clear = () => { setFrom(''); setTo(''); setCategoryId(''); setType(''); };

  return (
    <section>
      <h3>History</h3>
      <div className="filters">
        <label>From <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
        <label>To <input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label>
        <label>Category
          <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="">All</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label>Type
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>
        <button onClick={clear}>Clear filters</button>
      </div>

      {notice && <p className="msg ok">{notice}</p>}
      {shown.length === 0 && <p className="muted">No transactions to show.</p>}

      {shown.map((t) => (
        <div key={t.id} className="item">
          {editingId === t.id ? (
            <TransactionForm
              categories={categories}
              lockType
              submitLabel="Save changes"
              initial={{
                type: t.type, amount: String(t.amount), categoryId: t.categoryId || '',
                source: t.source || '', note: t.note || '', date: dateInput(t.date.toDate()),
              }}
              onSubmit={(values) => handleUpdate(t.id, values)}
              onCancel={() => setEditingId(null)}
            />
          ) : (
            <>
              <div className="item-main">
                <div>
                  <strong>{t.type === 'income' ? t.source : names[t.categoryId] || 'Unknown'}</strong>
                  <div className="muted">
                    {dateInput(t.date.toDate())}{t.note ? ' | ' + t.note : ''}
                  </div>
                </div>
                <strong className={t.type === 'income' ? 'pos' : 'neg'}>
                  {t.type === 'income' ? '+' : '-'} {naira(t.amount)}
                </strong>
              </div>
              <div className="row">
                <button className="small" onClick={() => { setEditingId(t.id); setNotice(''); }}>Edit</button>
                <button className="small danger" onClick={() => handleDelete(t.id)}>Delete</button>
              </div>
            </>
          )}
        </div>
      ))}
    </section>
  );
}
