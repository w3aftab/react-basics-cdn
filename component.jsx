const Card = ({ name, description, priceCents, image }) => {
  const [hasLike, setHasLike] = React.useState(false);
  return (
    <article style={{ backgroundColor: "#ffffff", textAlign: "center" }}>
      <h3>{name}</h3>
      <img src={image} alt={"Image"} width={"150"} />
      <p>Price: ${(priceCents / 100).toFixed(2)}</p>
      <button onClick={() => setHasLike(!hasLike)}>
        {hasLike ? "Liked" : "Like"}
      </button>
    </article>
  );
};
