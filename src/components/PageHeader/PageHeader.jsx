import React from "react";

const PageHeader = ({ title }) => {
  return (
    <div className="mb-5 border-b border-slate-200">
      <h1 className="pb-2.5 text-4xl">{title}</h1>
    </div>
  );
};

export default PageHeader;
