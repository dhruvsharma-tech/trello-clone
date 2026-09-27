import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBoard } from '../hooks/useBoard';
import { updateBoard, deleteBoard } from '../api/boardApi';
import { createList } from '../api/listApi';
import BoardHeader from '../components/board/BoardHeader';
import BoardForm from '../components/board/BoardForm';
import ListColumn from '../components/list/ListColumn';
import ListForm from '../components/list/ListForm';
import CardModal from '../components/card/CardModal';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import { sortByPosition } from '../utils/position';

function BoardPage() {
  const { boardId } = useParams();
  const navigate = useNavigate();
  const { board, loading, error, refetchBoard } = useBoard(boardId);

  const [showEditBoard, setShowEditBoard] = useState(false);
  const [showAddList, setShowAddList] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [selectedCardListName, setSelectedCardListName] = useState('');

  // ---- Edit Board ----
  const handleEditBoard = async (formData) => {
    await updateBoard(boardId, formData);
    await refetchBoard();
    setShowEditBoard(false);
  };

  // ---- Delete Board ----
  const handleDeleteBoard = async () => {
    const confirmed = window.confirm(
      'Delete this board and everything in it? This cannot be undone.'
    );

    if (!confirmed) return;

    try {
      await deleteBoard(boardId);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete board');
    }
  };

  // ---- Add List ----
  const handleAddList = async (name) => {
    await createList({ boardId, name });
    await refetchBoard();
    setShowAddList(false);
  };

  // ---- Open Card ----
  const handleCardClick = (card) => {
    // Find which list this card belongs to
    const parentList = board.lists?.find(
      (list) => list._id === card.listId ||
      list.cards?.some((c) => c._id === card._id)
    );

    setSelectedCard(card);
    setSelectedCardListName(parentList?.name || '');
  };

  // ---- Loading & Error ----
  if (loading) return <Loader />;

  if (error) {
    return (
      <main className="error-page">
        <button className="button" onClick={() => navigate('/')}>
          ← Back to Boards
        </button>
        <ErrorMessage message={error} />
      </main>
    );
  }

  if (!board) return null;

  const sortedLists = sortByPosition(board.lists || []);

  return (
    <main
      className="board-page"
      style={{
        background: 'linear-gradient(135deg, var(--swatch-1) 0%, var(--swatch-2) 60%, var(--swatch-3) 100%)',
      }}
    >
      {/* Board Header */}
      <BoardHeader
        board={board}
        onEdit={() => setShowEditBoard(true)}
        onDelete={handleDeleteBoard}
        onAddList={() => setShowAddList(true)}
      />

      {/* Board Content */}
      <section className="board-content">
        {sortedLists.length === 0 && !showAddList && (
          <div className="board-empty-state">
            <p>This board has no lists yet</p>
            <button
              className="button"
              onClick={() => setShowAddList(true)}
            >
              + Add Your First List
            </button>
          </div>
        )}

        {/* Render Lists */}
        {sortedLists.map((list) => (
          <ListColumn
            key={list._id}
            list={list}
            onBoardRefetch={refetchBoard}
            onCardClick={handleCardClick}
          />
        ))}

        {/* Add List Form or Button */}
        <div className="add-list-column">
          {showAddList ? (
            <ListForm
              onSubmit={handleAddList}
              onCancel={() => setShowAddList(false)}
            />
          ) : (
            <button
              className="add-list-button"
              onClick={() => setShowAddList(true)}
            >
              + Add another list
            </button>
          )}
        </div>
      </section>

      {/* Edit Board Modal */}
      <Modal
        isOpen={showEditBoard}
        onClose={() => setShowEditBoard(false)}
        title="Edit Board"
      >
        <BoardForm
          initialData={board}
          onSubmit={handleEditBoard}
          onCancel={() => setShowEditBoard(false)}
        />
      </Modal>

      {/* Card Detail Modal */}
      <CardModal
        card={selectedCard}
        listName={selectedCardListName}
        isOpen={!!selectedCard}
        onClose={() => setSelectedCard(null)}
        onBoardRefetch={refetchBoard}
      />
    </main>
  );
}

export default BoardPage;
