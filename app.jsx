const App = () => {
  return (
    <>
      <h1 style={{ textAlign: "center" }}>ReactJS basics with CDN</h1>

      <section className="card-container">
        {products.map((product) => {
          return (
            <>
              <Card {...product} />
            </>
          );
        })}
      </section>
    </>
  );
};
