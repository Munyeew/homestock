import { useState } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import "./App.css";
import InventoryItem from "./InventoryItem.jsx";

function App() {
  const [inventory, setInventory] = useState([
    {
      id: 1,
      name: "Shampoo",
      category: "Household & Personal Care",
      quantity: 2,
      location: "Bathroom Cabinet",
      expirationDate: "2027-06-30",
      image: "/shampoo.jpg",
    },
    {
      id: 2,
      name: "Eggs",
      category: "Dairy & Alternatives",
      quantity: 3,
      location: "Refrigerator",
      expirationDate: "2026-12-20",
      image: "/eggs.jpg",
    },
    {
      id: 3,
      name: "Detergent",
      category: "Household & Personal Care",
      quantity: 1,
      location: "Storage Room",
      expirationDate: "2028-03-15",
      image: "/detergent.jpg",
    },
    {
      id: 4,
      name: "Garlic",
      category: "Fresh Produce",
      quantity: 1,
      location: "Kitchen Pantry",
      expirationDate: "2026-12-30",
      image: "/garlic.jpg",
    },
  ]);
  const [itemName, setItemName] = useState("");
  const [itemCategory, setItemCategory] = useState("Household & Personal Care");
  const [itemQuantity, setItemQuantity] = useState("");
  const [itemLocation, setItemLocation] = useState("Kitchen Pantry");
  const [itemExpirationDate, setItemExpirationDate] = useState("");
  const [itemImage, setItemImage] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("Home");
  const locations = [
    "Home",
    "Kitchen Pantry",
    "Refrigerator",
    "Storage Room",
    "Bathroom Cabinet",
  ];
  const filteredInventory = inventory.filter((item) => {
    if (selectedLocation === "Home") {
      return true;
    } else if (selectedLocation === item.location) {
      return true;
    } else {
      return false;
    }
  });

  function addItem(event) {
    event.preventDefault();
    const newItem = {
      id: inventory.length + 1,
      name: itemName,
      category: itemCategory,
      quantity: Number(itemQuantity),
      location: itemLocation,
      expirationDate: itemExpirationDate,
      image: itemImage,
    };
    setInventory([...inventory, newItem]);
    setItemName("");
    setItemCategory("Household & Personal Care");
    setItemQuantity("");
    setItemLocation("Kitchen Pantry");
    setItemExpirationDate("");
    setItemImage("");
    setImageUrl("");
  }

  return (
    <>
      <div className="header">
        <div className="brand">
          <img
            src="/grocery.png"
            alt="HomeStock Logo"
            className="header-logo"
          />
          <h1>HomeStock</h1>
        </div>

        <div className="total-items">Items: {filteredInventory.length}</div>
      </div>
      <Container>
        <Row>
          <Col md={3}>
            <Card className="add-item-card">
              <Card.Body>
                <Card.Title>Add New Item</Card.Title>
                <Form onSubmit={addItem}>
                  <Form.Group className="mb-3">
                    <Form.Label>Item Name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter item name"
                      required
                      value={itemName}
                      onChange={(e) => setItemName(e.target.value)}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Category</Form.Label>
                    <Form.Select
                      value={itemCategory}
                      onChange={(e) => setItemCategory(e.target.value)}
                    >
                      <option>Household & Personal Care</option>
                      <option>Fresh Produce</option>
                      <option>Meat & Seafood</option>
                      <option>Beverages</option>
                      <option>Snacks & Packaged Foods</option>
                      <option>Dairy & Alternatives</option>
                      <option>Condiments & Spices</option>
                      <option>Other</option>
                    </Form.Select>
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Quantity</Form.Label>
                    <Form.Control
                      type="number"
                      placeholder="Enter quantity"
                      required
                      value={itemQuantity}
                      min="0"
                      step="1"
                      onChange={(e) => setItemQuantity(e.target.value)}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Location</Form.Label>
                    <Form.Select
                      value={itemLocation}
                      onChange={(e) => setItemLocation(e.target.value)}
                    >
                      <option>Kitchen Pantry</option>
                      <option>Refrigerator</option>
                      <option>Storage Room</option>
                      <option>Bathroom Cabinet</option>
                    </Form.Select>
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Expiration Date</Form.Label>
                    <Form.Control
                      type="date"
                      value={itemExpirationDate}
                      onChange={(e) => setItemExpirationDate(e.target.value)}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Upload Image</Form.Label>
                    <Form.Control
                      type="url"
                      placeholder="Enter image URL"
                      value={imageUrl}
                      onChange={(e) => {
                        setImageUrl(e.target.value);
                        setItemImage(e.target.value);
                      }}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Upload Image</Form.Label>
                    <Form.Control
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];

                        if (file) {
                          setItemImage(URL.createObjectURL(file));
                          setImageUrl("");
                        }
                      }}
                    />
                  </Form.Group>
                  <Button variant="primary" type="submit">
                    Add Item
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
          <Col md={9}>
            <h3>Inventory</h3>
            <div className="location-filter-bar">
              {locations.map((location) => {
                return (
                  <Button
                    key={location}
                    variant={
                      selectedLocation === location
                        ? "dark"
                        : "outline-secondary"
                    }
                    onClick={() => setSelectedLocation(location)}
                  >
                    {location}
                  </Button>
                );
              })}
            </div>
            <Row>
              {filteredInventory.length > 0 ? (
                filteredInventory.map((item) => {
                  return (
                    <Col key={item.id} sm={12} md={6} lg={4} className="mb-4">
                      <InventoryItem
                        name={item.name}
                        category={item.category}
                        quantity={item.quantity}
                        location={item.location}
                        image={item.image}
                        expirationDate={item.expirationDate}
                      />
                    </Col>
                  );
                })
              ) : (
                <p>No items found for the selected location.</p>
              )}
            </Row>
          </Col>
        </Row>
      </Container>
    </>
  );
}
export default App;
