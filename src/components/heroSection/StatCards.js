import React from "react";

const StatCards = ({ index, stat }) => {
  return (
    <div key={index}>
      <h3 className="text-3xl font-bold text-slate-900">{stat?.value}</h3>
      <p className="text-slate-600 mt-1">{stat?.label}</p>
    </div>
  );
};

export default StatCards;
