import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/admindash.css";

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [menu, setMenu] = useState([]);
  const [newItem, setNewItem] = useState({ name: "", price: "", image: null });
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("orders");
  const navigate = useNavigate();

  const token = localStorage.getItem("adminToken");
  const authHeader = { Authorization: `Bearer ${token}` };

  const fetchOrders = async () => {
    try {
      if (!token) return navigate("/admin-login");
      const res = await fetch("http://localhost:3001/api/admin/orders", {
        headers: authHeader,
      });
      if (!res.ok) throw new Error("Failed to fetch orders");
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error(err);
      setError("Could not load orders.");
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:3001/api/admin/users", {
        headers: authHeader,
      });
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMenu = async () => {
    try {
      const res = await fetch("http://localhost:3001/api/admin/menu", {
        headers: authHeader,
      });
      const data = await res.json();
      setMenu(data);
    } catch (err) {
      console.error(err);
    }
  };

  const addItemToMenu = async () => {
    try {
      const formData = new FormData();
      formData.append("name", newItem.name);
      formData.append("price", newItem.price);
      formData.append("image", newItem.image);

      const res = await fetch("http://localhost:3001/api/admin/menu", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (!res.ok) throw new Error();

      setNewItem({ name: "", price: "", image: null });
      fetchMenu();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteItemFromMenu = async (id) => {
    if (!window.confirm("Delete this item?")) return;

    try {
      const res = await fetch(`http://localhost:3001/api/admin/menu/${id}`, {
        method: "DELETE",
        headers: authHeader,
      });
      if (!res.ok) throw new Error();
      fetchMenu();
    } catch (err) {
      console.error(err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(
        `http://localhost:3001/api/admin/orders/${id}/${status}`,
        { method: "PUT", headers: authHeader }
      );
      const updatedOrder = await res.json();

      if (status === "accepted") {
        alert(`✅ ${updatedOrder.customer.name}'s order accepted`);
      }

      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  useEffect(() => {
    fetchOrders();
    fetchUsers();
    fetchMenu();
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <div className="admin-header">
        <h2>🛠️ Admin Dashboard</h2>

        <div className="admin-menu">
          <button
            className={activeTab === "orders" ? "active" : ""}
            onClick={() => setActiveTab("orders")}
          >
            Orders
          </button>

          <button
            className={activeTab === "users" ? "active" : ""}
            onClick={() => setActiveTab("users")}
          >
            Users
          </button>

          <button
            className={activeTab === "menu" ? "active" : ""}
            onClick={() => setActiveTab("menu")}
          >
            Menu
          </button>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {error && <p className="error">{error}</p>}

      {/* ===== ORDERS ===== */}
      {activeTab === "orders" && (
        <>
          {orders.length === 0 ? (
            <p>No orders yet</p>
          ) : (
            orders.map((order) => (
              <div key={order._id} className="order-card">
                <h3>{order.customer?.name}</h3>
                <p>📞 {order.customer?.phone}</p>
                <p>🏠 {order.customer?.address}</p>
                <p>Status: {order.status}</p>
                <p>Total: ₹{order.total}</p>

                <ul>
                  {order.items.map((item, i) => (
                    <li key={i}>
                      {item.name} × {item.quantity}
                    </li>
                  ))}
                </ul>

                {order.status === "pending" && (
                  <button
                    className="accept-btn"
                    onClick={() => updateStatus(order._id, "accepted")}
                  >
                    Accept
                  </button>
                )}

                {order.status === "delivered" && (
                  <p className="delivered-msg">Delivered</p>
                )}
              </div>
            ))
          )}
        </>
      )}

      {/* ===== USERS (CARD UI) ===== */}
      {activeTab === "users" && (
        <div className="users-grid">
          {users.map((user) => (
            <div key={user._id} className="user-card">
              <div className="user-avatar">
                {user.name?.charAt(0).toUpperCase()}
              </div>

              <div>
                <h3>{user.name}</h3>
                <p>{user.email}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===== MENU (CARD UI) ===== */}
      {activeTab === "menu" && (
        <div className="menu-section">
          <h2>Manage Menu</h2>

          <div className="menu-form">
            <input
              type="text"
              placeholder="Item name"
              value={newItem.name}
              onChange={(e) =>
                setNewItem({ ...newItem, name: e.target.value })
              }
            />

            <input
              type="number"
              placeholder="Price"
              value={newItem.price}
              onChange={(e) =>
                setNewItem({ ...newItem, price: e.target.value })
              }
            />

            <input
              type="file"
              onChange={(e) =>
                setNewItem({ ...newItem, image: e.target.files[0] })
              }
            />

            <button onClick={addItemToMenu}>Add</button>
          </div>

          <div className="menu-grid">
            {menu.map((item) => (
              <div key={item._id} className="food-card">
                <img
                  src={
                    item.image.startsWith("http")
                      ? item.image
                      : `http://localhost:3001/uploads/${item.image}`
                  }
                  alt={item.name}
                />

                <div className="food-info">
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => deleteItemFromMenu(item._id)}
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;