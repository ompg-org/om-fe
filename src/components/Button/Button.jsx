import React, { forwardRef } from "react";

import clsx from "clsx";

const classes = {
  default:
    "text-gray-900 border-gray-300 bg-white hover:bg-white-200 hover:border-gray-400 disabled:bg-white/50 disabled:border-gray-300/50 disabled:text-gray-900/50",
  primary:
    "text-white bg-blue-500 hover:bg-blue-600 border-blue-550 hover:border-blue-650 disabled:bg-blue-500/50",
  success:
    "text-white bg-green-600 hover:bg-green-700 border-green-650 hover:border-green-750 disabled:bg-green-600/50",
  info: "text-white bg-cyan-500 hover:bg-cyan-600 border-cyan-550 hover:border-cyan-650 disabled:bg-cyan-500/50",
  warning:
    "text-white bg-yellow-500 hover:bg-yellow-600 border-yellow-550 hover:border-yellow-650 disabled:bg-yellow-500/50",
  danger:
    "text-white bg-red-500 hover:bg-red-600 border-red-550 hover:border-red-650 disabled:bg-red-500/50",
};

const Button = forwardRef(
  (
    { className, type = "button", variant = "default", children, ...rest },
    ref
  ) => {
    return (
      <button
        type={type}
        className={clsx(
          className,
          classes[variant],
          "inline-flex items-center rounded-md border px-3 py-2 text-sm shadow-sm disabled:cursor-not-allowed"
        )}
        ref={ref}
        {...rest}
      >
        {children}
      </button>
    );
  }
);

export default Button;
