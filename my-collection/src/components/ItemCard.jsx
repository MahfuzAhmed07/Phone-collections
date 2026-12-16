import { Link } from "react-router-dom";

function ItemCard({ item }) {
  return (
    <div className="card">
      <h2>{item.name}</h2>
      <p>{item.brand}</p>
      <p>{item.category}</p>
      <Link to={`/items/${item.id}`}>View details</Link>
    </div>
  );
}

export default ItemCard;
