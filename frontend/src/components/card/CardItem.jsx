function CardItem({ card, onClick }) {
  return (
    <article
      className="card-item"
      onClick={() => onClick?.(card)}
    >
      <h3>{card.title}</h3>

      {card.description && (
        <p>{card.description}</p>
      )}
    </article>
  );
}

export default CardItem;
