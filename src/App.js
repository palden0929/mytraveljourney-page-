import react from "react";
import Header from "./components/Header";
import Cards from "./components/Cards";
import data from "./data";

function App() {
  const cardList = data.map((item) => {
    return <Cards key={item.id} item={item} />;
  });

  return (
    <div>
      <Header />
      <div className="cards-list">{cardList}</div>
    </div>
  );
}

export default App;
