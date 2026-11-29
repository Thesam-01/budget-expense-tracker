// Nav.jsx - bottom navigation bar
const PAGES = [
  ['home', 'Home'],
  ['add', 'Add'],
  ['history', 'History'],
  ['budgets', 'Budgets'],
  ['categories', 'Categories'],
];

export default function Nav({ page, onChange }) {
  return (
    <nav className="nav">
      {PAGES.map(([key, label]) => (
        <button key={key} className={page === key ? 'active' : ''} onClick={() => onChange(key)}>
          {label}
        </button>
      ))}
    </nav>
  );
}
