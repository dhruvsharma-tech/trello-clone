import { useNavigate } from 'react-router-dom';

function BoardHeader({ board, onEdit, onDelete, onAddList }) {
  const navigate = useNavigate();

  return (
    <header className="board-header">
      <button
        className="back-button"
        onClick={() => navigate('/')}
      >
        ← Back
      </button>

      <h1>{board.name}</h1>

      <div className="board-header-actions">
        <button onClick={onAddList}>
          + Add List
        </button>
        <button onClick={onEdit}>
          Edit
        </button>
        <button onClick={onDelete}>
          Delete
        </button>
      </div>
    </header>
  );
}

export default BoardHeader;
