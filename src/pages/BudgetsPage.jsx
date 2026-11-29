// BudgetsPage.jsx - set a monthly budget per category and see progress (FR7, FR8)
import { useState } from 'react';
import { naira, currentMonth } from '../utils/format';
import { inMonth, spentByCategory } from '../utils/summary';
import { budgetStatus } from '../services/budgetService';
import { saveBudget } from '../services/budgetManager';
import { CardIcon } from '../components/Icons';

function BudgetRow({ uid, category, budget, spent, month }) {
  const [limit, setLimit] = useState(budget ? String(budget.limitAmount) : '');
  const [msg, setMsg] = useState(null);
  const status = budget ? budgetStatus(spent, budget.limitAmount) : null;

  async function handleSave() {
    try {
      await saveBudget(uid, category.id, month, limit);
      setMsg({ type: 'ok', text: 'Saved.' });
    } catch (err) {
      setMsg({ type: 'error', text: err.message });
    }
  }

  return (
    <div className="block">
      <div className="block-head">
        <strong>{category.name}</strong>
        <span className="muted">Spent {naira(spent)}</span>
      </div>
      {status && (
        <>
          <div className={'bar ' + status.level}><div style={{ width: Math.min(status.percent, 100) + '%' }} /></div>
          <p className="muted">{status.percent}% of {naira(budget.limitAmount)} used</p>
        </>
      )}
      <div className="row">
        <input type="number" min="0" step="0.01" placeholder="Monthly limit" value={limit}
          onChange={(e) => setLimit(e.target.value)} />
        <button className="small primary" onClick={handleSave}>{budget ? 'Update' : 'Set budget'}</button>
      </div>
      {msg && <p className={'msg ' + msg.type}>{msg.text}</p>}
    </div>
  );
}

export default function BudgetsPage({ uid, data }) {
  const { transactions, categories, budgets } = data;
  const [month, setMonth] = useState(currentMonth());
  const spent = spentByCategory(inMonth(transactions, month));
  const monthBudgets = budgets.filter((b) => b.month === month);

  const scrollToList = () => document.getElementById('budget-list').scrollIntoView({ behavior: 'smooth' });

  return (
    <section>
      <h2 className="title">Budgets</h2>
      <label className="month-pill">
        <input type="month" value={month} onChange={(e) => e.target.value && setMonth(e.target.value)} />
      </label>

      {monthBudgets.length === 0 && (
        <div className="empty small-empty">
          <CardIcon />
          <h3>Create your first budget!</h3>
          <p className="muted">Pick a category below and set a monthly limit.</p>
          <button className="primary" onClick={scrollToList}>Create a budget</button>
        </div>
      )}

      <div id="budget-list">
        {categories.map((c) => (
          <BudgetRow
            key={c.id + '-' + month}
            uid={uid}
            category={c}
            month={month}
            spent={spent[c.id] || 0}
            budget={budgets.find((b) => b.categoryId === c.id && b.month === month)}
          />
        ))}
      </div>
    </section>
  );
}
