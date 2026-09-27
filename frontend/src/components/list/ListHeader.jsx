import { useState } from 'react';
import { updateList } from '../../api/listApi';

function ListHeader({ list, onUpdated, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(list.name);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) {
      setName(list.name);
      setIsEditing(false);
      return;
    }

    if (name.trim() === list.name) {
      setIsEditing(false);
      return;
    }

    try {
      setLoading(true);
      await updateList(list._id, { name: name.trim() });
      await onUpdated();
      setIsEditing(false);
    } catch (err) {
      console.error('Failed to update list:', err);
      setName(list.name);
      setIsEditing(false);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      handleSave();
    }
    if (event.key === 'Escape') {
      setName(list.name);
      setIsEditing(false);
    }
  };

  return (
    <div className="list-header">
      {isEditing ? (
        <input
          type="text"
          className="list-edit-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          maxLength={100}
          autoFocus
          disabled={loading}
        />
      ) : (
        <h2
          onClick={() => setIsEditing(true)}
          title="Click to edit"
          className="list-header-title"
        >
          {list.name}
        </h2>
      )}

      <div className="list-header-actions">
        <button
          onClick={onDelete}
          title="Delete list"
        >
          🗑
        </button>
      </div>
    </div>
  );
}

export default ListHeader;
