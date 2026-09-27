import { useState } from 'react';
import Button from '../common/Button';
import ErrorMessage from '../common/ErrorMessage';

function CardForm({ onSubmit, onCancel, initialData = {} }) {
  const [title, setTitle] = useState(initialData.title || '');
  const [description, setDescription] = useState(
    initialData.description || ''
  );
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!title.trim()) {
      setError('Card title is required');
      return;
    }

    if (title.trim().length > 200) {
      setError('Title must be 200 characters or less');
      return;
    }

    if (description.length > 2000) {
      setError('Description must be 2000 characters or less');
      return;
    }

    try {
      setLoading(true);
      setError('');

      await onSubmit({
        title: title.trim(),
        description: description.trim()
      });
    } catch (err) {
      setError(
        err.response?.data?.error || 'Failed to save card'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <ErrorMessage message={error} />

      <div className="form-group">
        <label htmlFor="card-title">Card Title *</label>
        <input
          id="card-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter card title"
          maxLength={200}
          autoFocus
        />
      </div>

      <div className="form-group">
        <label htmlFor="card-description">Description</label>
        <textarea
          id="card-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter card description (optional)"
          maxLength={2000}
          rows={5}
        />
      </div>

      <div className="form-actions">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={loading}>
          {loading
            ? 'Saving...'
            : initialData._id
            ? 'Save Changes'
            : 'Create Card'}
        </Button>
      </div>
    </form>
  );
}

export default CardForm;
