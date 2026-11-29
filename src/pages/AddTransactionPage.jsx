// AddTransactionPage.jsx - record income or an expense (FR3, FR4)
import { useState } from 'react';
import TransactionForm from '../components/TransactionForm';
import { saveTransaction } from '../services/transactionService';

export default function AddTransactionPage({ uid, categories }) {
  const [result, setResult] = useState(null);
  const [formKey, setFormKey] = useState(0);

  async function handleSave(values) {
    const warning = await saveTransaction(uid, values);
    const category = categories.find((c) => c.id === values.categoryId);
    setResult({ warning, name: category ? category.name : '' });
    setFormKey((k) => k + 1); // empties the form
  }

  return (
    <section>
      <h2 className="title">Add a transaction</h2>
      {result && <p className="msg ok">Saved.</p>}
      {result && result.warning && (
        <p className={'msg ' + (result.warning.level === 'exceeded' ? 'error' : 'warn')}>
          {result.warning.level === 'exceeded'
            ? `Warning: your ${result.name} budget is exceeded (${result.warning.percent}% used).`
            : `Warning: your ${result.name} budget is at ${result.warning.percent}%.`}
        </p>
      )}
      <div className="block">
        <TransactionForm key={formKey} categories={categories} submitLabel="Save" onSubmit={handleSave} />
      </div>
    </section>
  );
}
