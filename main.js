const Card = ({ title, para, btn }) => {
  return (
    <article>
      <h3>{title}</h3>
      <p>{para}</p>
      <button>{btn}</button>
    </article>
  );
};
