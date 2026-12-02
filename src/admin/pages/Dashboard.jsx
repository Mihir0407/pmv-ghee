
import {
  ShoppingBag,
  IndianRupee,
  Users,
  Clock3,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";

const stats = [
  {
    title: "Total Revenue",
    value: "₹1,25,000",
    change: "+12.5%",
    icon: IndianRupee,
  },
  {
    title: "Total Orders",
    value: "156",
    change: "+8.2%",
    icon: ShoppingBag,
  },
  {
    title: "Total Customers",
    value: "124",
    change: "+5.4%",
    icon: Users,
  },
  {
    title: "Pending Orders",
    value: "12",
    change: "Needs attention",
    icon: Clock3,
  },
];

const recentOrders = [
  { id: "PMV1001", customer: "Rahul Patel", date: "02 Dec 2026", amount: "₹1,500", status: "Confirmed" },
  { id: "PMV1002", customer: "Amit Shah", date: "02 Dec 2026", amount: "₹2,200", status: "Processing" },
  { id: "PMV1003", customer: "Neha Joshi", date: "01 Dec 2026", amount: "₹950", status: "Shipped" },
  { id: "PMV1004", customer: "Karan Mehta", date: "01 Dec 2026", amount: "₹1,800", status: "Delivered" },
];

function Dashboard() {
  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">OVERVIEW</p>
          <h1>Dashboard</h1>
          <p>Here's what's happening with your store.</p>
        </div>
      </div>

      <div className="admin-stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="admin-stat-card" key={stat.title}>
              <div className="admin-stat-top">
                <span>{stat.title}</span>
                <div className="admin-stat-icon">
                  <Icon size={20} />
                </div>
              </div>

              <h2>{stat.value}</h2>
              <span className="admin-stat-change positive">
                {stat.change}
              </span>
            </div>
          );
        })}
      </div>

      <section className="admin-panel">
        <div className="admin-panel-header">
          <div>
            <h2>Recent Orders</h2>
            <p>Latest customer orders</p>
          </div>

          <Link to="/admin/orders" className="admin-text-link">
            View All Orders <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td className="admin-order-id">{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.date}</td>
                  <td>{order.amount}</td>
                  <td>
                    <span className={`admin-status ${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
