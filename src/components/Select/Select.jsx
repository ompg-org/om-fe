import React from "react";

import clsx from "clsx";

const Select = ({
  label,
  name,
  options,
  placeholder,
  description,
  classes,
  ...rest
}) => {
  return (
    <div className={clsx("mb-4", classes?.root)}>
      {!!label && (
        <label
          htmlFor={name}
          className="mb-1 block text-sm font-medium leading-6 text-gray-900"
        >
          {label}
        </label>
      )}
      <select
        id={name}
        className="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6"
        {...rest}
      >
        <option value="">{placeholder || "-- Select --"}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {!!description && (
        <p className="mt-1 text-xs leading-5 text-gray-600">{description}</p>
      )}
    </div>
  );
};

export default Select;
