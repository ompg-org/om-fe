import React, { Fragment, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { Tab } from "@headlessui/react";
import clsx from "clsx";

const Tabs = ({ items }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const onChange = (index) => {
    setSearchParams({ tabIndex: index + 1 });
  };

  const tabIndex = Number(searchParams.get("tabIndex") || "1");

  useEffect(() => {
    if (!items[tabIndex - 1]?.content) {
      onChange(0);
    }
  }, [tabIndex]);

  return (
    <div>
      <Tab.Group selectedIndex={tabIndex - 1} onChange={onChange}>
        <Tab.List className="mb-2.5 border-b">
          {items.map((tab, index) => (
            <Tab
              key={index}
              as={Fragment}
              className={({ selected }) =>
                clsx(
                  selected
                    ? "-mb-px border border-b-transparent bg-white outline-none"
                    : "",
                  "cursor-pointer rounded-t px-4 py-2 font-medium text-gray-800"
                )
              }
            >
              {tab.url ? (
                <Link to={tab.url}>{tab.header}</Link>
              ) : (
                <button>{tab.header}</button>
              )}
            </Tab>
          ))}
        </Tab.List>
        <Tab.Panels>
          {items.map((tab, index) => (
            <Tab.Panel key={index}>{tab.content}</Tab.Panel>
          ))}
        </Tab.Panels>
      </Tab.Group>
    </div>
  );
};

export default Tabs;
