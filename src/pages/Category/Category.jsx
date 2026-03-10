import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { CheckIcon } from "@heroicons/react/24/solid";

import { Button, Modal, PageHeader, Table } from "@/components";
import { useConfirm } from "@/contexts";
import { useModal } from "@/hooks";
import { CategoryService } from "@/services";
import { showToast } from "@/store/slices/toastSlice";

import CategoryForm from "./CategoryForm.jsx";

const Category = () => {
  const {
    client: {
      domain: { domain },
    },
  } = useSelector(({ user }) => user);
  const dispatch = useDispatch();
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState(null);
  const [isOrderChanged, setIsOrderChanged] = useState(false);
  const [isShow, toggleModal] = useModal();
  const confirm = useConfirm();

  useEffect(() => {
    getCategories();
  }, []);

  const getRowData = (data) => {
    return data.map((category) => ({
      ...category,
      link: (
        <a
          href={`https://${domain}/?category=${category.id}`}
          target="_blank"
          className="text-blue-500 hover:text-blue-700 hover:underline"
        >
          link
        </a>
      ),
      edit: (
        <span
          className="cursor-pointer text-blue-500 hover:text-blue-700 hover:underline"
          onClick={() => {
            setSelected(category);
            toggleModal();
          }}
        >
          edit
        </span>
      ),
      delete: (
        <span
          className="cursor-pointer text-blue-500 hover:text-blue-700 hover:underline"
          onClick={() => {
            confirm().then(() => {
              CategoryService.delete(category.id).then(() => {
                dispatch(showToast({ message: "Delete Success!" }));
                getCategories();
              });
            });
          }}
        >
          delete
        </span>
      ),
    }));
  };

  const getCategories = () => {
    CategoryService.list().then((res) => {
      setIsOrderChanged(false);
      setCategories(getRowData(res.data));
      if (isShow) {
        toggleModal();
      }
    });
  };

  const handleDataChange = (data) => {
    setIsOrderChanged(true);
    setCategories(data.map((item, index) => ({ ...item, position: index })));
  };

  const updateOrder = () => {
    CategoryService.bulk_update(categories)
      .then((res) => {
        dispatch(showToast({ message: "Update Success!" }));
        setCategories(getRowData(res.data));
        setIsOrderChanged(false);
      })
      .catch(() => {
        dispatch(showToast({ message: "Update Failed!", type: "error" }));
      });
  };

  return (
    <>
      <PageHeader title="Categories" />
      <CategoryForm fetch={getCategories} />
      <Table
        columns={[
          {
            key: "name",
            header: "Label",
          },
          {
            key: "livestream",
            header: "Live Streaming",
          },
          {
            key: "hidden",
            header: "Excluded from Lists",
          },
          {
            key: "link",
            header: "Category Standalone Link",
          },
          {
            key: "edit",
            header: "Edit",
          },
          {
            key: "delete",
            header: "Delete",
          },
        ]}
        rows={categories}
        onRowsDataChange={handleDataChange}
        draggable
      />
      {isOrderChanged && (
        <Button variant="info" className="mt-2" onClick={updateOrder}>
          <CheckIcon
            className="-ml-0.5 mr-1.5 h-5 w-5 text-white"
            aria-hidden="true"
          />{" "}
          Update Order
        </Button>
      )}
      <Modal show={isShow} onClose={toggleModal}>
        <CategoryForm category={selected} fetch={getCategories} />
      </Modal>
    </>
  );
};

export default Category;
