import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { FunnelIcon, VideoCameraIcon } from "@heroicons/react/24/solid";
import dayjs from "dayjs";

import { Button, PageHeader, PaginatedTable, Select } from "@/components";
import { AgendaProviders } from "@/config/constants";
import { CategoryService, SessionService } from "@/services";

const List = () => {
  const settings = useSelector(({ settings }) => settings);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState();
  const [renderKey, setRenderKey] = useState(false);

  useEffect(() => {
    CategoryService.list().then((res) => {
      setCategories(
        res.data.map((cat) => ({ label: cat.name, value: cat.id }))
      );
    });
  }, []);

  const columns = [
    {
      accessorKey: "title",
      header: "Session",
      enableSorting: false,
    },
    {
      accessorKey: "start_date",
      header: "Date",
      enableSorting: false,
      cell: (info) => dayjs(info.getValue()).format("dddd, MM/DD/YYYY"),
    },
    {
      accessorKey: "operation",
      header: "Operations",
      enableSorting: false,
      cell: (info) => (
        <div key={info.row.id}>
          <Link
            to={`/sessions/${info.row.id}`}
            className="text-indigo-600 hover:text-indigo-900"
          >
            View
          </Link>{" "}
          |{" "}
          <Link
            to={`/sessions/${info.row.id}?tabIndex=2`}
            className="text-indigo-600 hover:text-indigo-900"
          >
            Edit
          </Link>
        </div>
      ),
    },
  ];

  const fetchSessions = ({ offset, limit }) => {
    return SessionService.list({
      category,
      offset,
      limit,
    });
  };

  return (
    <>
      <PageHeader title="Sessions" />
      <div>
        <Link to="/sessions/create">
          <Button className="mr-1 mb-1">
            <VideoCameraIcon
              className="-ml-0.5 mr-1.5 h-5 w-5 text-gray-600"
              aria-hidden="true"
            />{" "}
            Add Session
          </Button>
        </Link>
        {AgendaProviders.map(
          (provider) =>
            settings[`${provider.value}_provider`] &&
            settings[`${provider.value}_${provider.type || "id"}`] && (
              <Link
                to={`/sessions/import/${provider.value}`}
                key={provider.value}
              >
                <Button className="mr-1 mb-1">
                  <VideoCameraIcon
                    className="-ml-0.5 mr-1.5 h-5 w-5 text-gray-600"
                    aria-hidden="true"
                  />{" "}
                  Import Session from {provider.label}
                </Button>
              </Link>
            )
        )}
      </div>

      <div className="mt-3 flex w-full items-end gap-5">
        <Select
          name="filter"
          options={categories}
          placeholder="All"
          label="Filter by category:"
          classes={{ root: "flex-1" }}
          onChange={(e) => setCategory(e.target.value)}
        />
        <Button
          className="mb-4"
          variant="primary"
          onClick={() => setRenderKey(!renderKey)}
        >
          <FunnelIcon className="-ml-0.5 mr-1.5 h-5 w-5" aria-hidden="true" />{" "}
          Filter
        </Button>
      </div>
      <PaginatedTable
        columns={columns}
        getTableData={fetchSessions}
        key={renderKey}
      />
    </>
  );
};

export default List;
