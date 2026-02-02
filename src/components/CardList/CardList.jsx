import { useCharacterQuery } from "../../service/useCharacter";
import { Card } from "../Card/Card";
import "./CardList.scss";

export const CardList = () => {
  const { characters, isPending, error, isError } = useCharacterQuery();

  const hasData = characters?.results?.length > 0;

  if (isPending && !hasData) {
    return (
      <div className="card-list__status">
        <span className="loader"></span>
      </div>
    );
  }

  if (isError && !hasData) {
    return (
      <div className="card-list__status">
        <p>Ошибка: {error?.message || "загрузки контента"}</p>
      </div>
    );
  }

  return (
    <div className="container">
      <section className="card-list">
        {characters?.results?.map((character) => (
          <Card key={character.id} {...character} />
        ))}
      </section>
    </div>
  );
};
