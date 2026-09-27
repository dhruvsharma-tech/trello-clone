import { useState } from 'react';
import Button from '../common/Button';
import ErrorMessage from '../common/ErrorMessage';
import { getActiveSwatches } from '../../utils/applyPalette';

// Color picker uses the active palette's swatch family — not hardcoded hex values.
// This keeps the board color within the session's color family.
const PALETTE_COLORS = getActiveSwatches();

function BoardForm({ onSubmit, onCancel, initialData = {} }) {
  const [name, setName] = useState(initialData.name || '');
  const [description, setDescription] = useState(
    initialData.description || ''
  );
  const [color, setColor] = useState(
    initialData.color || PALETTE_COLORS[2] // default to middle swatch
  );
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Frontend validation
    if (!name.trim()) {
      setError('Board name is required');
      return;
    }

    if (name.trim().length > 100) {
      setError('Board name must be 100 characters or less');
      return;
    }

    if (description.length > 500) {
      setError('Description must be 500 characters or less');
      return;
    }

    try {
      setLoading(true);
      setError('');

      await onSubmit({
        name: name.trim(),
        description: description.trim(),
        color
      });
    } catch (err) {
      setError(
        err.response?.data?.error || 'Failed to save board'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <ErrorMessage message={error} />

      <div className="form-group">
        <label htmlFor="board-name">Board Name *</label>
        <input
          id="board-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter board name"
          maxLength={100}
          autoFocus
        />
      </div>

      <div className="form-group">
        <label htmlFor="board-description">Description</label>
        <textarea
          id="board-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter board description (optional)"
          maxLength={500}
          rows={3}
        />
      </div>

      <div className="form-group">
        <label>Board Color</label>
        <div className="color-picker">
          {PALETTE_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              className={`color-option ${color === c ? 'selected' : ''}`}
              style={{ backgroundColor: c }}
              onClick={() => setColor(c)}
              title={c}
            />
          ))}
        </div>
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
        <Button
          type="submit"
          disabled={loading}
        >
          {loading ? 'Saving...' : initialData._id ? 'Save Changes' : 'Create Board'}
        </Button>
      </div>
    </form>
  );
}

export default BoardForm;