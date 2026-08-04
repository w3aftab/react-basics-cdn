const MyButton = ({ stock }) => {
  const [count, setCount] = React.useState(0);

  const handleClick = () => {
    if (count < stock) {
      setCount(count + 1);
    }
  };

  return <button onClick={handleClick}>{count}</button>;
};

const Card = ({ name, description, priceCents, image, stock }) => {
  const [hasLike, setHasLike] = React.useState(false);
  return (
    <article className="card">
      <h3>{name}</h3>
      <img src={image} alt={"Image"} width={"150"} />
      <p>Price: ${(priceCents / 100).toFixed(2)}</p>
      <button onClick={() => setHasLike(!hasLike)}>
        {hasLike ? "Liked" : "Like"}
      </button>
      <MyButton stock={stock} />
    </article>
  );
};
