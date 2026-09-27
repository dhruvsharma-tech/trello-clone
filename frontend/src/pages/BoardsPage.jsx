import { useState } from 'react';
import { useBoards } from '../hooks/useBoards';
import { createBoard, updateBoard, deleteBoard } from '../api/boardApi';
import BoardCard from '../components/board/BoardCard';
import BoardForm from '../components/board/BoardForm';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';

function BoardsPage() {
  const { boards, loading, error, refetchBoards } = useBoards();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingBoard, setEditingBoard] = useState(null);

  // ---- Create ----
  const handleCreate = async (formData) => {
    await createBoard(formData);
    await refetchBoards();
    setShowCreateModal(false);
  };

  // ---- Edit ----
  const handleEditClick = (board) => {
    setEditingBoard(board);
  };

  const handleUpdate = async (formData) => {
    await updateBoard(editingBoard._id, formData);
    await refetchBoards();
    setEditingBoard(null);
  };

  // ---- Delete ----
  const handleDelete = async (boardId) => {
    const confirmed = window.confirm(
      'Delete this board and all its lists and cards? This cannot be undone.'
    );

    if (!confirmed) return;

    try {
      await deleteBoard(boardId);
      await refetchBoards();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete board');
    }
  };

  if (loading) return <Loader />;

  return (
    <main className="boards-page">
      {/* Page Header */}
      <header className="page-header">
        <h1>Your Boards</h1>
        <button
          className="button"
          onClick={() => setShowCreateModal(true)}
        >
          + Create Board
        </button>
      </header>

      {/* Error */}
      <ErrorMessage message={error} />

      {/* Boards Grid */}
      {boards.length === 0 ? (
        <div className="empty-state">
          <h2>No boards yet</h2>
          <p>Create your first board to get started</p>
          <button
            className="button"
            onClick={() => setShowCreateModal(true)}
          >
            Create Your First Board
          </button>
        </div>
      ) : (
        <section className="boards-grid">
          {boards.map((board) => (
            <BoardCard
              key={board._id}
              board={board}
              onEdit={handleEditClick}
              onDelete={handleDelete}
            />
          ))}
        </section>
      )}

      {/* Create Board Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Board"
      >
        <BoardForm
          onSubmit={handleCreate}
          onCancel={() => setShowCreateModal(false)}
        />
      </Modal>

      {/* Edit Board Modal */}
      <Modal
        isOpen={!!editingBoard}
        onClose={() => setEditingBoard(null)}
        title="Edit Board"
      >
        {editingBoard && (
          <BoardForm
            initialData={editingBoard}
            onSubmit={handleUpdate}
            onCancel={() => setEditingBoard(null)}
          />
        )}
      </Modal>
    </main>
  );
}

export default BoardsPage;
