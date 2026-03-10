import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import { CheckIcon } from "@heroicons/react/24/solid/index.js";

import { Button, Card } from "@/components";
import { UserService } from "@/services";
import { showToast } from "@/store/slices/toastSlice.js";

const UserCategoryEdit = ({ user, allCategories, refresh }) => {
  const { id, email, categories } = user;
  const [selected, setSelected] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    setSelected(categories);
  }, [categories]);

  const onSave = () => {
    UserService.setCategories(id, selected)
      .then(() => {
        dispatch(showToast({ message: "Update Success!" }));
      })
      .catch(() => {
        dispatch(showToast({ message: "Update Failed!", type: "error" }));
      })
      .finally(() => refresh());
  };

  return (
    <Card
      heading={
        <span className="p-2.5 text-xl">Update categories for {email}</span>
      }
    >
      <div className="grid gap-2">
        <div className="flex items-center">
          <input
            id="all"
            type="checkbox"
            className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"
            tabIndex={-1}
            onChange={(e) => {
              if (e.target.checked) {
                setSelected(allCategories.map(({ id }) => id));
              } else {
                setSelected([]);
              }
            }}
          />
          <label htmlFor="all" className="ml-2 block text-sm text-gray-900">
            Select All
          </label>
        </div>
        <h1 className="font-bold">Allow categories</h1>
        {allCategories?.map(({ id, name }) => (
          <div className="flex items-center" key={id}>
            <input
              id={`cat_${id}`}
              type="checkbox"
              className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"
              checked={selected.includes(id)}
              tabIndex={-1}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelected([...selected, id]);
                } else {
                  setSelected(selected.filter((c) => c !== id));
                }
              }}
            />
            <label
              htmlFor={`cat_${id}`}
              className="ml-2 block text-sm text-gray-900"
            >
              {name}
            </label>
          </div>
        ))}
        <Button
          variant="success"
          className="justify-self-start focus-visible:outline-0"
          onClick={onSave}
        >
          <CheckIcon
            className="-ml-0.5 mr-1.5 h-5 w-5 text-white"
            aria-hidden="true"
          />{" "}
          Save
        </Button>
      </div>
    </Card>
  );
};

export default UserCategoryEdit;
