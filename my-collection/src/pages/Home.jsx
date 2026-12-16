import { items } from "../data/items";

function Home() {
  return (
    <div>
      <h1>Welcome to My Phone Collection</h1>
      <p>I have {items.length} phones in my collection.</p>
    </div>
  );
}

export default Home;
