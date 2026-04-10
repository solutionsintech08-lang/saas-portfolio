import React from "react";
import SalesChart from "../components/SalesChart";
import ActivityFeed from "../components/ActivityFeed";
import "../styles/dashboard.css";

const Dashboard = () => {

  // ✅ FIX: stats defined
  const stats = [
    { title: "Revenue", value: "₹12,400", color: "neon" },
    { title: "Orders", value: "1,240", color: "neon blue" },
    { title: "Customers", value: "890", color: "neon green" }
  ];

  return (
    <div>

      {/* 🚀 HERO SECTION */}
      <div className="hero">
        <h1>🚀 SaaS Dashboard</h1>
        <p>Welcome back — let’s build something amazing</p>
      </div>

      {/* 🔥 KPI CARDS */}
      <div className="dashboard-grid">

        {stats.map((stat, index) => (
          <div key={index} className={`card ${stat.color}`}>

            <h4>{stat.title}</h4>

            <h2 style={{ marginTop: "10px" }}>
              {stat.value}
            </h2>

            <span style={{
              color: "#4ade80",
              fontSize: "12px"
            }}>
              ↑ 12% from last month
            </span>

          </div>
        ))}

      </div>

      {/* 📊 CHART */}
      <div className="card neon" style={{ marginTop: "30px" }}>
        <SalesChart />
      </div>

      {/* 📌 ACTIVITY */}
      <div style={{ marginTop: "30px" }}>
        <ActivityFeed />
      </div>

    </div>
  );
};

export default Dashboard;