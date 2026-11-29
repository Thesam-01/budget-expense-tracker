// ActivityRow.jsx - one transaction: round letter, title, date, amount
import { naira, dateInput } from '../utils/format';

export default function ActivityRow({ t, names }) {
  const title = t.type === 'income' ? t.source : names[t.categoryId] || 'Unknown';
  return (
    <div className="activity">
      <span className={'avatar ' + t.type}>{(title || '?').charAt(0).toUpperCase()}</span>
      <div className="activity-text">
        <strong>{title}</strong>
        <span className="muted">{dateInput(t.date.toDate())}{t.note ? ' \u00B7 ' + t.note : ''}</span>
      </div>
      <strong className={t.type === 'income' ? 'pos' : 'neg'}>
        {t.type === 'income' ? '+' : '-'} {naira(t.amount)}
      </strong>
    </div>
  );
}
