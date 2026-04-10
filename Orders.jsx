import React, { useState } from "react";

function Orders() {
  const [orders, setOrders] = useState([
    { id: 1, customer: "Rahul", amount: 1200, status: "pending" },
    { id: 2, customer: "Priya", amount: 800, status: "shipped" },
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newOrder, setNewOrder] = useState({
    customer: "",
    amount: "",
    status: "pending"
  });

  // ADD ORDER
  const addOrder = () => {
    if (!newOrder.customer || !newOrder.amount) return;

    setOrders([
      { id: Date.now(), ...newOrder },
      ...orders
    ]);

    setNewOrder({ customer: "", amount: "", status: "pending" });
    setShowModal(false);
  };

  // DELETE
  const deleteOrder = (id) => {
    setOrders(orders.filter(o => o.id !== id));
  };

  // UPDATE STATUS
  const updateStatus = (id) => {
    setOrders(orders.map(o => {
      if (o.id === id) {
        if (o.status === "pending") return { ...o, status: "shipped" };
        if (o.status === "shipped") return { ...o, status: "delivered" };
        return { ...o, status: "pending" };
      }
      return o;
    }));
  };

  // FILTER
  const filtered = orders.filter(o =>
    o.customer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-content">

      {/* HEADER */}
      <div className="page-header">
        <h2>Orders</h2>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          + Add Order
        </button>
      </div>

      {/* SEARCH */}
      <input
        className="input"
        placeholder="Search customer..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* TABLE */}
      <table className="table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map(order => (
            <tr key={order.id}>
              <td>{order.customer}</td>
              <td>₹{order.amount}</td>
              <td>
                <span className={`badge ${order.status}`}>
                  {order.status}
                </span>
              </td>
              <td>
                <button onClick={() => updateStatus(order.id)}>
                  Change Status
                </button>
                {" "}
                <button onClick={() => deleteOrder(order.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* MODAL */}
      {showModal && (
        <div className="modal">
          <div className="modal-box">
            <h3>Add Order</h3>

            <input
              className="input"
              placeholder="Customer Name"
              value={newOrder.customer}
              onChange={(e) =>
                setNewOrder({ ...newOrder, customer: e.target.value })
              }
            />

            <br /><br />

            <input
              className="input"
              placeholder="Amount"
              value={newOrder.amount}
              onChange={(e) =>
                setNewOrder({ ...newOrder, amount: e.target.value })
              }
            />

            <br /><br />

            <button className="btn-primary" onClick={addOrder}>
              Save
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default Orders;