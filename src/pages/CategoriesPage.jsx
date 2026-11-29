// CategoriesPage.jsx - default and custom categories (FR6)
import { useState } from 'react';
import { addCategory } from '../services/categoryService';

export default function CategoriesPage({ uid, categories }) {
  const [name, setName] = useState('');
  const [msg, setMsg] = useState(null);

  async function handleAdd(e) {
    e.preventDefault();
    try {
      await addCategory(uid, name, categories);
      setName('');
      setMsg({ type: 'ok', text: 'Category added.' });
    } catch (err) {
      setMsg({ type: 'error', text: err.message });
    }
  }

  return (
    <section>
      <h2 className="title">Categories</h2>
      <div className="block">
        <form onSubmit={handleAdd} className="form">
          <label>New category
            <input type="text" placeholder="e.g. Hostel Fees" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <button type="submit" className="primary">Add category</button>
          {msg && <p className={'msg ' + msg.type}>{msg.text}</p>}
        </form>
      </div>
      <div className="block">
        {categories.map((c) => (
          <div key={c.id} className="activity">
            <span className="avatar">{c.name.charAt(0).toUpperCase()}</span>
            <div className="activity-text"><strong>{c.name}</strong></div>
            <span className="tag">{c.isDefault ? 'default' : 'custom'}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
