const App = () => {
  return (
    <>
      <h1 style={{ textAlign: "center" }}>Hello, React!</h1>
      <section>
        <Card title={"First Card"} para={"I ama 1st paragraph."} btn={"Like"} />
        <Card
          title={"Second Card"}
          para={"I ama 2nd paragraph."}
          btn={"Comment"}
        />
      </section>
    </>
  );
};
