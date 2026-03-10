import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";

import { PlusIcon } from "@heroicons/react/24/solid";

import { Button, Card, FormItem } from "@/components";
import { CategoryService } from "@/services";
import { showToast } from "@/store/slices/toastSlice";

const CategoryForm = ({ category, fetch }) => {
  const dispatch = useDispatch();
  const {
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (category) {
      reset(category);
    }
  }, [category]);
  const onSubmit = (data) => {
    if (!watch("id")) {
      CategoryService.create(data).then(() => {
        dispatch(showToast({ message: "Create Success!" }));
        reset();
        fetch();
      });
    } else {
      CategoryService.update(data.id, data).then(() => {
        dispatch(showToast({ message: "Update Success!" }));
        fetch();
      });
    }
  };

  return (
    <>
      <Card heading={`${watch("id") ? "Edit" : "Add"} Category`}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FormItem
            component="input"
            name="name"
            label="Category"
            type="text"
            control={control}
            rules={{
              required: "Name is required",
            }}
            errors={errors}
          />
          <FormItem
            component="checkbox"
            placeholder="Live stream sessions in this category"
            description="Checking this box will create a button on your front page allowing users to see when this category is being streamed live."
            name="livestream"
            control={control}
            errors={errors}
          />
          <FormItem
            component="checkbox"
            placeholder="Exclude this category from listings"
            description="Checking this box to hide this category from the public front page listing. You can still link users directly to the standalone category page."
            name="hidden"
            control={control}
            errors={errors}
          />
          {watch("id") ? (
            <Button variant="info" type="submit">
              <PlusIcon
                className="-ml-0.5 mr-1.5 h-5 w-5 text-white"
                aria-hidden="true"
              />{" "}
              Edit Category
            </Button>
          ) : (
            <Button variant="success" type="submit">
              <PlusIcon
                className="-ml-0.5 mr-1.5 h-5 w-5 text-white"
                aria-hidden="true"
              />{" "}
              Add Category
            </Button>
          )}
        </form>
      </Card>
    </>
  );
};

export default CategoryForm;
