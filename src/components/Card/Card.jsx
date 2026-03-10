import React from "react";

import clsx from "clsx";

const Card = ({ heading, className, children }) => {
  return (
    <div className={clsx("mb-4 rounded border border-gray-300", className)}>
      {heading && (
        <div className="border-b border-gray-300 bg-gray-200 px-3 py-3 sm:px-4">
          <h3 className="text-base leading-6 text-gray-900">{heading}</h3>
        </div>
      )}
      <div className="px-3 py-3 sm:px-4">{children}</div>
    </div>
  );
};

export default Card;
