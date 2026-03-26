import React from "react";
import DashboardLayout from "./components/DashboardLayout";
import DashboardCard from "./components/DashboardCard";

function App() {
  return (
    <DashboardLayout>
      <div className="card-grid">

        <DashboardCard title="Total Users" value="1204">
          Active users this month
        </DashboardCard>

        <DashboardCard title="Projects" value="45">
          Ongoing projects
        </DashboardCard>

        <DashboardCard title="Revenue" value="$3,200">
          Last 30 days revenue
        </DashboardCard>

        <DashboardCard title="Sessions" value="890">
          Active sessions now
        </DashboardCard>

      </div>
    </DashboardLayout>
  );
}

export default App;