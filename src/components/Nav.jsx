// Nav.jsx - bottom navigation bar with the black + button in the middle
import { HomeIcon, ListIcon, PlusIcon, PieIcon, TagIcon } from './Icons';

const LEFT = [['home', 'Home', HomeIcon], ['history', 'History', ListIcon]];
const RIGHT = [['budgets', 'Budgets', PieIcon], ['categories', 'Categories', TagIcon]];

export default function Nav({ page, onChange }) {
  const item = ([key, label, Icon]) => (
    <button key={key} className={'nav-item' + (page === key ? ' active' : '')} onClick={() => onChange(key)}>
      <Icon />
      <span>{label}</span>
    </button>
  );

  return (
    <nav className="nav">
      {LEFT.map(item)}
      <button className="fab" aria-label="Add transaction" onClick={() => onChange('add')}>
        <PlusIcon />
      </button>
      {RIGHT.map(item)}
    </nav>
  );
}
