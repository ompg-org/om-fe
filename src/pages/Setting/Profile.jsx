import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import { CheckIcon } from "@heroicons/react/24/solid";

import { Button, FormItem, PageHeader } from "@/components";
import { UserService } from "@/services";
import http from "@/services/base.service";
import { fetchSettings } from "@/store/slices/settingSlice.js";
import { showToast } from "@/store/slices/toastSlice";
import { me } from "@/store/slices/userSlice";

const tzOptions = Intl.supportedValuesOf("timeZone").map((tz) => ({
  label: tz,
  value: tz,
}));

const Profile = () => {
  const user = useSelector(({ user }) => user);
  const dispatch = useDispatch();

  const {
    handleSubmit,
    control,
    formState: { errors },
    reset,
    setError,
  } = useForm();

  useEffect(() => {
    const { client, first_name, last_name, timezone } = user;
    const {
      domain: { domain, title },
      group,
      population,
    } = client;
    const site_id = domain.split(".")[0];
    reset({
      site_id,
      group,
      population,
      title,
      first_name,
      last_name,
      timezone,
    });
  }, [user]);

  const onSubmit = (data) => {
    UserService.updateProfile(data)
      .then(() => {
        dispatch(showToast({ message: "Update Success!" }));
        if (data?.site_id) {
          http.setTenant(`${data.site_id}.${import.meta.env.VITE_OMPG_DOMAIN}`);
        }
        dispatch(me());
        dispatch(fetchSettings());
      })
      .catch((err) => {
        dispatch(showToast({ message: "Update Failed!", type: "error" }));
        if (err?.data?.site_id) {
          setError("site_id", { message: err.data.site_id });
        }
      });
  };

  return (
    <>
      <PageHeader title="Profile Settings" />
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormItem
          component="input"
          name="site_id"
          label="Your unique site id (letters, numbers, and dashes only) *"
          suffix={`.${import.meta.env.VITE_OMPG_DOMAIN}`}
          description={
            <>
              The id is used as a subdomain on the standalone site and required
              for all use cases.{" "}
              <b>
                If you change this after you have already embedded components
                you will need to update them.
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
          name="title"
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
          name="first_name"
          label="First Name *"
          control={control}
          errors={errors}
          rules={{
            required: "This field is required",
          }}
        />
        <FormItem
          component="input"
          name="last_name"
          label="Last Name *"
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
        <FormItem
          component="select"
          name="timezone"
          label="Timezone *"
          options={tzOptions}
          control={control}
          errors={errors}
          rules={{
            required: "This field is required",
          }}
        />
        <Button variant="success" type="submit">
          <CheckIcon
            className="-ml-0.5 mr-1.5 h-5 w-5 text-white"
            aria-hidden="true"
          />{" "}
          Save
        </Button>
      </form>
    </>
  );
};

export default Profile;
