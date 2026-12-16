import { Link, useParams } from "react-router-dom";
import { items } from "../data/items";

function ItemDetail() {
  const { id } = useParams();
  const item = items.find((i) => i.id === Number(id));

  if (!item) {
    return (
      <div>
        <h1>Phone not found</h1>
        <Link to="/items">Back to list</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{item.name}</h1>
      <p>ID: {item.id}</p>
      <p>Brand: {item.brand}</p>
      <p>Category: {item.category}</p>
      <p>Release year: {item.year}</p>
      <Link to="/items">Back to list</Link>
    </div>
  );
}

export default ItemDetail;
