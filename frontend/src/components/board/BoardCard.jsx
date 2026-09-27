import { useNavigate } from 'react-router-dom';

/**
 * Pick a swatch number (1–5) consistently for a given board based
 * on its MongoDB _id. This makes each board card a different shade
 * of the active palette family without being random on every render.
 */
function getSwatchIndex(id = '') {
  // Sum the char codes of the last 4 characters of the ID
  const slice = id.slice(-4);
  const sum = [...slice].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return (sum % 5) + 1; // 1 through 5
}

function BoardCard({ board, onEdit, onDelete }) {
  const navigate = useNavigate();
  const swatchNum = getSwatchIndex(board._id);

  const handleCardClick = () => {
    navigate(`/board/${board._id}`);
  };

  const handleEdit = (event) => {
    event.stopPropagation();
    onEdit(board);
  };

  const handleDelete = (event) => {
    event.stopPropagation();
    onDelete(board._id);
  };

  return (
    <article
      className="board-card"
      style={{ backgroundColor: `var(--swatch-${swatchNum})` }}
      onClick={handleCardClick}
    >
      <div>
        <h2>{board.name}</h2>
        {board.description && (
          <p>{board.description}</p>
        )}
      </div>

      <div className="board-card-actions">
        <button onClick={handleEdit}>Edit</button>
        <button onClick={handleDelete}>Delete</button>
      </div>
    </article>
  );
}

export default BoardCard;
