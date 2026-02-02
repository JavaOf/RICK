import "./Card.scss";

export const Card = (props) => {
  const { name, origin, image, location, status, species } = props;
  const statusKey = status.toLowerCase();

  const STATUS_MAP = {
    alive: "status__icon--alive",
    dead: "status__icon--dead",
    unknown: "status__icon--unknown",
  };

  const statusClass = STATUS_MAP[statusKey] || STATUS_MAP.unknown;

  return (
    <article className="card">
      <div className="card__image-wrapper">
        <img src={image} alt={name} className="card__img" />
      </div>

      <div className="card__content">
        <section className="card__section">
          <h2 className="card__name">{name}</h2>
          <div className="card__status status">
            <span className={`status__icon ${statusClass}`}></span>
            <span className="status__text">
              {status} - {species}
            </span>
          </div>
        </section>

        <section className="card__section">
          <span className="card__label">Last known location:</span>
          <span className="card__value">{location?.name}</span>
        </section>

        <section className="card__section">
          <span className="card__label">First seen in:</span>
          <span className="card__value">{origin?.name}</span>
        </section>
      </div>
    </article>
  );
};
