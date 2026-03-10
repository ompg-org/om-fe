import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import { CheckIcon } from "@heroicons/react/24/solid";

import { Button, Card, FormItem, PageHeader } from "@/components";
import { SettingService } from "@/services";
import { fetchSettings } from "@/store/slices/settingSlice";
import { showToast } from "@/store/slices/toastSlice";

const Cuepoint = () => {
  const settings = useSelector(({ settings }) => settings);
  const dispatch = useDispatch();
  const {
    handleSubmit,
    control,
    formState: { errors, dirtyFields },
    reset,
  } = useForm();

  useEffect(() => {
    reset(settings);
  }, [settings]);

  const onSubmit = (data) => {
    const updatedData = Object.fromEntries(
      Object.entries(data).filter(([key]) => dirtyFields[key])
    );

    const formData = new FormData();

    for (const [key, value] of Object.entries(updatedData)) {
      if (value && value instanceof File) formData.append(key, value);
    }
    formData.append("data", JSON.stringify(updatedData));

    SettingService.update(formData)
      .then(() => {
        dispatch(showToast({ message: "Update Success!" }));
        dispatch(fetchSettings());
      })
      .catch(() => {
        dispatch(showToast({ message: "Update Failed!", type: "error" }));
      });
  };

  return (
    <>
      <PageHeader title="Time Stamping / Cuepoint Management" />
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormItem
          component="checkbox"
          placeholder="Keep time stamps unpublished by default?"
          description="By default agenda items that you timestamp become available publically as soon as you reset the live timer. If you check this box they will remain unpublished until you publish them on the cuepoints tab."
          name="default_unpublish_cuepoints"
          control={control}
          errors={errors}
        />
        <Card heading="Minutes">
          <FormItem
            component="checkbox"
            placeholder="Create finalized copy of minutes when they are published?"
            description="By default minutes are finalized manually by going to the minutes tab on the session. If this option is checked minutes will be automatically finalized when published."
            name="default_finalize_minutes"
            classes={{ root: "mb-0" }}
            control={control}
            errors={errors}
          />
        </Card>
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

export default Cuepoint;
