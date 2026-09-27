import { useState } from 'react';
import Button from '../common/Button';

function ListForm({ onSubmit, onCancel }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!name.trim()) {
      setError('List name is required');
      return;
    }

    if (name.trim().length > 100) {
      setError('List name must be 100 characters or less');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await onSubmit(name.trim());
      setName('');
    } catch (err) {
      setError(
        err.response?.data?.error || 'Failed to create list'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-list-form">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError('');
          }}
          placeholder="Enter list name"
          maxLength={100}
          autoFocus
        />

        {error && (
          <p className="form-error-inline">{error}</p>
        )}

        <div className="add-list-form-actions">
          <Button type="submit" disabled={loading}>
            {loading ? 'Adding...' : 'Add List'}
          </Button>
          <button
            type="button"
            className="cancel-icon-btn"
            onClick={onCancel}
          >
            ×
          </button>
        </div>
      </form>
    </div>
  );
}

export default ListForm;
