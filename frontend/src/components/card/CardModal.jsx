import { useState } from 'react';
import { updateCard, deleteCard } from '../../api/cardApi';
import Modal from '../common/Modal';
import CardForm from './CardForm';
import Button from '../common/Button';

function CardModal({ card, listName, isOpen, onClose, onBoardRefetch }) {
  const [isEditing, setIsEditing] = useState(false);

  if (!card) return null;

  const handleUpdate = async (formData) => {
    await updateCard(card._id, formData);
    await onBoardRefetch();
    setIsEditing(false);
    onClose();
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Delete card "${card.title}"?`
    );

    if (!confirmed) return;

    await deleteCard(card._id);
    await onBoardRefetch();
    onClose();
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        setIsEditing(false);
        onClose();
      }}
      title={isEditing ? 'Edit Card' : 'Card Details'}
    >
      {isEditing ? (
        <CardForm
          initialData={card}
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <>
          <h3 className="card-modal-title">{card.title}</h3>

          {listName && (
            <p className="card-modal-list-name">
              in list: <strong>{listName}</strong>
            </p>
          )}

          {card.description && (
            <div className="card-modal-section">
              <h3>Description</h3>
              <p>{card.description}</p>
            </div>
          )}

          <div className="card-modal-section">
            <h3>Dates</h3>
            <div className="card-modal-dates">
              <p>Created: {formatDate(card.createdAt)}</p>
              {card.updatedAt !== card.createdAt && (
                <p>Updated: {formatDate(card.updatedAt)}</p>
              )}
            </div>
          </div>

          <div className="card-modal-actions">
            <Button onClick={() => setIsEditing(true)}>
              Edit
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </>
      )}
    </Modal>
  );
}

export default CardModal;
