
import { useState } from "react";
import { Search, Filter } from "lucide-react";

const initialOrders = [
  { id: "PMV1001", customer: "Rahul Patel", phone: "9876543210", date: "02 Dec 2026", amount: 1500, status: "Confirmed" },
  { id: "PMV1002", customer: "Amit Shah", phone: "9876543211", date: "02 Dec 2026", amount: 2200, status: "Processing" },
  { id: "PMV1003", customer: "Neha Joshi", phone: "9876543212", date: "01 Dec 2026", amount: 950, status: "Shipped" },
  { id: "PMV1004", customer: "Karan Mehta", phone: "9876543213", date: "01 Dec 2026", amount: 1800, status: "Delivered" },
  { id: "PMV1005", customer: "Priya Desai", phone: "9876543214", date: "01 Dec 2026", amount: 1250, status: "Confirmed" },
];

const statuses = ["Confirmed", "Processing", "Shipped", "Delivered"];

function AdminOrders() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      order.phone.includes(search);

    const matchesFilter =
      filter === "All" || order.status === filter;

    return matchesSearch && matchesFilter;
  });

  const updateStatus = (id, newStatus) => {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === id
          ? { ...order, status: newStatus }
          : order
      )
    );
  };

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">STORE MANAGEMENT</p>
          <h1>Orders</h1>
          <p>View customer orders and manage their progress.</p>
        </div>
      </div>

      <section className="admin-panel">
        <div className="admin-orders-toolbar">
          <div className="admin-search">
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search order, customer or phone..."
            />
          </div>

          <div className="admin-filter">
            <Filter size={17} />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Orders</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Phone</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td className="admin-order-id">{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.phone}</td>
                  <td>{order.date}</td>
                  <td>₹{order.amount.toLocaleString("en-IN")}</td>
                  <td>
                    <select
                      className={`admin-status-select ${order.status.toLowerCase()}`}
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(order.id, e.target.value)
                      }
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan="6" className="admin-empty">
                    No matching orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="admin-table-footer">
          Showing {filteredOrders.length} of {orders.length} orders
        </div>
      </section>
    </div>
  );
}

export default AdminOrders;
