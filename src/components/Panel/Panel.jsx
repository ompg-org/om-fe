import React from "react";

import clsx from "clsx";

const Panel = ({ className, children }) => {
  return (
    <div className={clsx("bg-white shadow sm:rounded-lg", className)}>
      <div className="px-4 py-5 sm:px-6">{children}</div>
    </div>
  );
};

export default Panel;
