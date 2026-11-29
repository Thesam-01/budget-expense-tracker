// Icons.jsx - small line icons (no extra library needed)
const base = {
  width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round',
};

export const HomeIcon = () => (
  <svg {...base}><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></svg>
);
export const ListIcon = () => (
  <svg {...base}><path d="M8 6h13M8 12h13M8 18h13" /><path d="M3 6h.01M3 12h.01M3 18h.01" /></svg>
);
export const PlusIcon = () => (
  <svg {...base} strokeWidth="2.4"><path d="M12 5v14M5 12h14" /></svg>
);
export const PieIcon = () => (
  <svg {...base}><path d="M21 12A9 9 0 1 1 12 3v9z" /><path d="M15 3.5A9 9 0 0 1 20.5 9H15z" /></svg>
);
export const TagIcon = () => (
  <svg {...base}><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1" /></svg>
);
export const LogoutIcon = () => (
  <svg {...base}><path d="M9 4H5v16h4" /><path d="M16 8l4 4-4 4M20 12H9" /></svg>
);
export const CardIcon = () => (
  <svg {...base} width="44" height="44" strokeWidth="1.6">
    <rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h4" />
  </svg>
);
