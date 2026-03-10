import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Button, FormItem } from "@/components/index.js";
import { ClientService } from "@/services";
import { showToast } from "@/store/slices/toastSlice.js";
import { me } from "@/store/slices/userSlice";

const ClientSetup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    handleSubmit,
    control,
    formState: { errors },
    setError,
  } = useForm();

  const onSubmit = (data) => {
    ClientService.create(data)
      .then(() => {
        dispatch(
          showToast({ message: "Domain Set Up Successfully!", type: "error" })
        );
        dispatch(me())
          .unwrap()
          .then(() => {
            navigate("/youtube/setup");
          });
      })
      .catch((err) => {
        dispatch(
          showToast({ message: "Domain Set Up Failed!", type: "error" })
        );
        if (err?.data?.site_id) {
          setError("site_id", { message: err?.data?.site_id });
        }
      });
  };

  return (
    <>
      <div className="flex min-h-full flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="mt-8 sm:mx-auto sm:w-full">
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <h1 className="text-lg font-semibold leading-7 text-gray-900">
              Choose Your Domain and Site Title
            </h1>
            <p className="mt-1 text-sm leading-6 text-gray-600">
              You can use the OMP by embedding it in your own site, or on a
              separate standalone site. Either way we need a unique domain name
              and a title to go with it.
            </p>
            <form className="mt-4 space-y-6" onSubmit={handleSubmit(onSubmit)}>
              <FormItem
                component="input"
                name="site_id"
                label="Your unique site id (letters, numbers, and dashes only) *"
                suffix={`.${import.meta.env.VITE_OMPG_DOMAIN}`}
                description={
                  <>
                    The id is used as a subdomain on the standalone site and
                    required for all use cases.{" "}
                    <b>
                      If you change this after you have already embedded
                      components you will need to update them.
                    </b>
                  </>
                }
                control={control}
                errors={errors}
                rules={{
                  required: "This field is required",
                  pattern: {
                    value: /^(?!-)[a-zA-Z0-9-]{1,63}(?<!-)$/,
                    message:
                      "Invalid subdomain (only letters, numbers, and hyphens allowed; no leading/trailing hyphen)",
                  },
                }}
              />
              <FormItem
                component="input"
                name="site_title"
                label="Site Title *"
                description="Title displayed on the standalone site. The title is not displayed on embedded components."
                control={control}
                errors={errors}
                rules={{
                  required: "This field is required",
                }}
              />
              <FormItem
                component="input"
                name="group"
                label="Government Entity / Organization *"
                control={control}
                errors={errors}
                rules={{
                  required: "This field is required",
                }}
              />
              <FormItem
                component="input"
                name="population"
                label="Size of population *"
                control={control}
                errors={errors}
                type="number"
                rules={{
                  required: "This field is required",
                }}
              />
              <Button
                variant="primary"
                className="w-full justify-center py-2 px-3 font-semibold"
                type="submit"
              >
                Next
              </Button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ClientSetup;
