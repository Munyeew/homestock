import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";
function InventoryItem({
  image,
  name,
  category,
  quantity,
  location,
  expirationDate,
}) {
  return (
    <Card className="inventory-card">
      <Card.Img variant="top" src={image || "/default.jpg"} alt={name} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <span className="item-category">{category}</span>
          <br />
          Quantity: {quantity}
          {quantity <= 2 ? (
            <Badge bg="danger">Low Stock</Badge>
          ) : (
            <Badge bg="success">In Stock</Badge>
          )}
          <br />
          Location: {location}
          <br />
          <span className="item-expiration">
            Expiration Date: {expirationDate || "Not specified"}
          </span>
        </Card.Text>
      </Card.Body>
    </Card>
  );
}
export default InventoryItem;
