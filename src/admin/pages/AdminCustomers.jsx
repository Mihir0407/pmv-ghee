
import { useState } from "react";
import { Search, Users } from "lucide-react";

const customers = [
  { id: 1, name: "Rahul Patel", email: "rahul@example.com", phone: "9876543210", orders: 5, spent: 7500 },
  { id: 2, name: "Amit Shah", email: "amit@example.com", phone: "9876543211", orders: 3, spent: 5200 },
  { id: 3, name: "Neha Joshi", email: "neha@example.com", phone: "9876543212", orders: 4, spent: 6100 },
  { id: 4, name: "Karan Mehta", email: "karan@example.com", phone: "9876543213", orders: 2, spent: 2800 },
  { id: 5, name: "Priya Desai", email: "priya@example.com", phone: "9876543214", orders: 6, spent: 9200 },
];

function AdminCustomers() {
  const [search, setSearch] = useState("");

  const filteredCustomers = customers.filter((customer) =>
    `${customer.name} ${customer.email} ${customer.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">CUSTOMER MANAGEMENT</p>
          <h1>Customers</h1>
          <p>View registered customer information.</p>
        </div>
      </div>

      <div className="admin-customer-summary">
        <div className="admin-customer-summary-icon">
          <Users size={23} />
        </div>
        <div>
          <span>Total Customers</span>
          <h2>{customers.length}</h2>
        </div>
      </div>

      <section className="admin-panel">
        <div className="admin-panel-header">
          <div>
            <h2>Customer List</h2>
            <p>Customer details and purchase summary</p>
          </div>
        </div>

        <div className="admin-orders-toolbar">
          <div className="admin-search">
            <Search size={18} />
            <input
              placeholder="Search customers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Total Orders</th>
                <th>Total Spent</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td className="admin-customer-name">{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.phone}</td>
                  <td>{customer.orders}</td>
                  <td>₹{customer.spent.toLocaleString("en-IN")}</td>
                </tr>
              ))}

              {filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan="5" className="admin-empty">
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default AdminCustomers;
