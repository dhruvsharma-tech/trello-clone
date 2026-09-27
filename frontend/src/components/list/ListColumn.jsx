import { useMemo, useState } from 'react';
import { deleteList } from '../../api/listApi';
import { createCard } from '../../api/cardApi';
import ListHeader from './ListHeader';
import CardItem from '../card/CardItem';

function ListColumn({ list, onBoardRefetch, onCardClick }) {
  const [showCardForm, setShowCardForm] = useState(false);
  const [cardTitle, setCardTitle] = useState('');
  const [cardLoading, setCardLoading] = useState(false);

  // Sort cards by position
  const cards = useMemo(() => {
    return [...(list.cards || [])].sort(
      (a, b) => a.position - b.position
    );
  }, [list.cards]);

  const handleDeleteList = async () => {
    const confirmed = window.confirm(
      `Delete "${list.name}" and all its cards?`
    );

    if (!confirmed) return;

    try {
      await deleteList(list._id);
      await onBoardRefetch();
    } catch (err) {
      console.error('Failed to delete list:', err);
      alert('Failed to delete list. Please try again.');
    }
  };

  const handleAddCard = async (event) => {
    event.preventDefault();

    if (!cardTitle.trim()) return;

    try {
      setCardLoading(true);

      await createCard({
        listId: list._id,
        title: cardTitle.trim()
      });

      setCardTitle('');
      setShowCardForm(false);
      await onBoardRefetch();
    } catch (err) {
      console.error('Failed to create card:', err);
      alert('Failed to create card. Please try again.');
    } finally {
      setCardLoading(false);
    }
  };

  return (
    <article className="list-column">
      <ListHeader
        list={list}
        onUpdated={onBoardRefetch}
        onDelete={handleDeleteList}
      />

      <div className="card-list">
        {cards.length === 0 && !showCardForm && (
          <p className="card-list-empty">No cards yet</p>
        )}

        {cards.map((card) => (
          <CardItem
            key={card._id}
            card={card}
            onClick={onCardClick}
          />
        ))}

        {showCardForm && (
          <div className="card-form">
            <form onSubmit={handleAddCard}>
              <textarea
                value={cardTitle}
                onChange={(e) => setCardTitle(e.target.value)}
                placeholder="Enter card title"
                autoFocus
                rows={2}
                maxLength={200}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleAddCard(e);
                  }
                  if (e.key === 'Escape') {
                    setShowCardForm(false);
                    setCardTitle('');
                  }
                }}
              />
              <div className="card-form-actions">
                <button
                  type="submit"
                  className="button"
                  disabled={cardLoading || !cardTitle.trim()}
                >
                  {cardLoading ? 'Adding...' : 'Add Card'}
                </button>
                <button
                  type="button"
                  className="cancel-icon-btn"
                  onClick={() => {
                    setShowCardForm(false);
                    setCardTitle('');
                  }}
                >
                  ×
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {!showCardForm && (
        <button
          className="add-card-button"
          onClick={() => setShowCardForm(true)}
        >
          + Add a card
        </button>
      )}
    </article>
  );
}

export default ListColumn;
