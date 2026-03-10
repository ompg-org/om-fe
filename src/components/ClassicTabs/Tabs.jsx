import React from "react";
import { useSearchParams } from "react-router-dom";

import clsx from "clsx";

const Tabs = ({ items, setActiveTab }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const onSetActiveTab = (index) => {
    setSearchParams({ tabIndex: index });
  };

  const tabIndex = Number(searchParams.get("tabIndex") || "1");

  return (
    <div className="mb-2.5">
      <div className="sm:hidden">
        <label htmlFor="tabs" className="sr-only">
          Select a tab
        </label>
        {/* Use an "onChange" listener to redirect the user to the selected tab URL. */}
        <select
          id="tabs"
          name="tabs"
          className="block w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
          defaultValue={tabIndex - 1}
          onChange={(e) => onSetActiveTab(e.currentTarget.value)}
        >
          {items.map((tab, index) => (
            <option key={index} value={index + 1}>
              {tab.name}
            </option>
          ))}
        </select>
      </div>
      <div className="hidden sm:block">
        <nav className="flex border-b" aria-label="Tabs">
          {items.map((tab, index) => (
            <a
              key={tab.name}
              className={clsx(
                index + 1 === tabIndex
                  ? "-mb-px border-t border-r border-l bg-white"
                  : "",
                "cursor-pointer rounded-t px-4 py-2 font-medium text-gray-800"
              )}
              aria-current={index + 1 === tabIndex ? "page" : undefined}
              onClick={() => onSetActiveTab(index + 1)}
            >
              {tab.name}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Tabs;
