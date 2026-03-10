import React, { useEffect, useState } from "react";

import { Modal, PageHeader, PaginatedTable } from "@/components/index.js";
import { useModal } from "@/hooks/index.js";
import UserCategoryEdit from "@/pages/User/CategoryEdit/index.js";
import { CategoryService, ClientService } from "@/services";

const User = () => {
  const [allCategories, setAllCategories] = useState([]);
  const [selectedUser, setSelectedUser] = useState();
  const [isShow, toggleModal] = useModal();
  const [renderKey, setRenderKey] = useState(false);

  useEffect(() => {
    CategoryService.list().then((res) => {
      setAllCategories(res.data);
    });
  }, []);

  const columns = [
    {
      accessorKey: "email",
      header: "Email",
      enableSorting: false,
    },
    {
      accessorKey: "categories",
      header: "Allowed Categories",
      enableSorting: false,
      cell: (info) =>
        allCategories
          .filter((cat) => info.getValue()?.includes(cat.id))
          .map((cat) => cat.name)
          .join(", "),
    },
    {
      key: "operation",
      header: "Operations",
      enableSorting: false,
      cell: ({ row }) => (
        <div key={row.id}>
          <span
            onClick={() => {
              setSelectedUser(row.original);
              toggleModal();
            }}
            className="cursor-pointer text-indigo-600 hover:text-indigo-900 hover:underline"
          >
            Edit
          </span>
        </div>
      ),
    },
  ];

  const fetchUsers = ({ offset, limit }) => {
    return ClientService.userList({
      offset,
      limit,
    });
  };

  return (
    <>
      <PageHeader title="Users" />
      <PaginatedTable
        columns={columns}
        getTableData={fetchUsers}
        key={renderKey}
      />
      <Modal show={isShow} onClose={toggleModal}>
        <UserCategoryEdit
          user={selectedUser}
          allCategories={allCategories}
          refresh={() => {
            toggleModal();
            setRenderKey(!renderKey);
          }}
        />
      </Modal>
    </>
  );
};

export default User;
