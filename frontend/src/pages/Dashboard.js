import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    itemName: "",
    description: "",
    type: "",
    location: "",
    date: "",
    contactInfo: ""
  });

  // FETCH ITEMS
  const fetchItems = async () => {
    const res = await axios.get("https://lost-found-system-tngi.onrender.com/api/items");
    setItems(res.data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // ADD ITEM
  const addItem = async () => {
    await axios.post(
      "https://lost-found-system-tngi.onrender.com/api/items",
      form,
      { headers: { Authorization: token } }
    );
    fetchItems();
  };

  // DELETE ITEM
  const deleteItem = async (id) => {
    await axios.delete(
      `https://lost-found-system-tngi.onrender.com/api/items/${id}`,
      { headers: { Authorization: token } }
    );
    fetchItems();
  };

  // UPDATE ITEM
  const updateItem = async (id) => {
    const newName = prompt("Enter new item name:");
    if (!newName) return;

    await axios.put(
      `https://lost-found-system-tngi.onrender.com/api/items/${id}`,
      { itemName: newName },
      { headers: { Authorization: token } }
    );

    fetchItems();
  };

  // SEARCH
  const searchItems = async () => {
    const res = await axios.get(
      `https://lost-found-system-tngi.onrender.com/api/items/search?name=${search}`
    );
    setItems(res.data);
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div>
      <h2>Dashboard</h2>

      {/* ADD ITEM */}
      <h3>Add Item</h3>
      <input placeholder="Name" onChange={(e) => setForm({...form, itemName: e.target.value})} />
      <input placeholder="Description" onChange={(e) => setForm({...form, description: e.target.value})} />
      <input placeholder="Type (Lost/Found)" onChange={(e) => setForm({...form, type: e.target.value})} />
      <input placeholder="Location" onChange={(e) => setForm({...form, location: e.target.value})} />
      <input placeholder="Date" onChange={(e) => setForm({...form, date: e.target.value})} />
      <input placeholder="Contact Info" onChange={(e) => setForm({...form, contactInfo: e.target.value})} />
      <button onClick={addItem}>Add</button>

      {/* SEARCH */}
      <h3>Search</h3>
      <input onChange={(e) => setSearch(e.target.value)} />
      <button onClick={searchItems}>Search</button>
      <button onClick={fetchItems}>Reset</button>

      {/* ITEMS LIST */}
      <h3>All Items</h3>
      {items.map((item) => (
        <div key={item._id} style={{border:"1px solid black", margin:"10px", padding:"10px"}}>
          <p><b>{item.itemName}</b></p>
          <p>{item.description}</p>
          <p>{item.type} | {item.location}</p>
          <p>{item.date}</p>
          <p>{item.contactInfo}</p>

          <button onClick={() => updateItem(item._id)}>Update</button>
          <button onClick={() => deleteItem(item._id)}>Delete</button>
        </div>
      ))}

      <br />
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;