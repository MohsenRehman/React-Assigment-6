import React from "react";

function DashboardCard(props) {
  const { title, value, children } = props;

  return (
    <div className="dashboard-card">
      <h4>{title}</h4>
      <h2>{value}</h2>
      <p>{children}</p>
    </div>
  );
}

export default DashboardCard;