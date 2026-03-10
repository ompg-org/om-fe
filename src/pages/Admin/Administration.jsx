import React, { useState } from "react";
import { useDispatch } from "react-redux";

import { FunnelIcon } from "@heroicons/react/24/solid";
import dayjs from "dayjs";

import { Button, PaginatedTable } from "@/components";
import { useConfirm } from "@/contexts";
import { UserService } from "@/services";
import { showToast } from "@/store/slices/toastSlice";

const Administration = () => {
  const [search, setSearch] = useState();
  const [renderKey, setRenderKey] = useState(false);
  const dispatch = useDispatch();
  const confirm = useConfirm();

  const columns = [
    {
      accessorKey: "site_title",
      header: "Site",
      enableSorting: false,
    },
    {
      accessorKey: "user",
      header: "User",
      enableSorting: false,
      cell: (info) =>
        `${info.row.original.first_name} ${info.row.original.last_name}`,
    },
    {
      accessorKey: "last_login",
      header: "Last Access",
      enableSorting: false,
      cell: (info) => dayjs(info.getValue()).format("dddd, MM/DD/YYYY"),
    },
    {
      accessorKey: "date_joined",
      header: "Created",
      enableSorting: false,
      cell: (info) => dayjs(info.getValue()).format("dddd, MM/DD/YYYY"),
    },
    {
      accessorKey: "operation",
      header: "Operations",
      enableSorting: false,
      cell: (info) => (
        <div key={info.row.id}>
          {info.row.original.is_active ? (
            <span
              className="cursor-pointer text-indigo-600 hover:text-indigo-900"
              onClick={() => blockUser(info.row.id)}
            >
              Block
            </span>
          ) : (
            <span
              className="cursor-pointer text-indigo-600 hover:text-indigo-900"
              onClick={() => unBlockUser(info.row.id)}
            >
              UnBlock
            </span>
          )}{" "}
          |{" "}
          <span
            className="cursor-pointer text-indigo-600 hover:text-indigo-900"
            onClick={() => deleteUser(info.row.id)}
          >
            Delete
          </span>
        </div>
      ),
    },
  ];

  const getTableData = (params) => {
    return UserService.list({ ...params, search });
  };

  const blockUser = (userId) => {
    confirm({
      title: "Are you sure you want to block this user?",
    }).then(() => {
      UserService.blockUser(userId)
        .then(() => {
          dispatch(showToast({ message: "User Blocked" }));
          setRenderKey(!renderKey);
        })
        .catch(() => {
          dispatch(
            showToast({ message: "Failed to block user", type: "error" })
          );
        });
    });
  };

  const unBlockUser = (userId) => {
    UserService.unblockUser(userId)
      .then(() => {
        dispatch(showToast({ message: "User UnBlocked" }));
        setRenderKey(!renderKey);
      })
      .catch(() => {
        dispatch(
          showToast({ message: "Failed to unblock user", type: "error" })
        );
      });
  };

  const deleteUser = (userId) => {
    confirm({
      title: "Are you sure you want to delete this user?",
      content: "This action cannot be undone.",
    }).then(() => {
      UserService.deleteUser(userId)
        .then(() => {
          dispatch(showToast({ message: "User Deleted" }));
          setRenderKey(!renderKey);
        })
        .catch(() => {
          dispatch(
            showToast({ message: "Failed to delete user", type: "error" })
          );
        });
    });
  };
  return (
    <div className="pt-4">
      <p className="pb-2 text-2xl">Users</p>
      <div className="mt-3 flex w-full items-center gap-5">
        <input
          className="h-7 w-full rounded border py-4 px-2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button variant="primary" onClick={() => setRenderKey(!renderKey)}>
          <FunnelIcon className="-ml-0.5 mr-1.5 h-5 w-5" aria-hidden="true" />{" "}
          Filter
        </Button>
      </div>
      <PaginatedTable
        columns={columns}
        getTableData={getTableData}
        key={renderKey}
      />
    </div>
  );
};

export default Administration;
