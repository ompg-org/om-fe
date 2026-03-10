import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import { CheckIcon } from "@heroicons/react/24/solid";

import { Button, FormItem, PageHeader } from "@/components";
import { DocumentTypes } from "@/config/constants";
import { SettingService } from "@/services";
import { fetchSettings } from "@/store/slices/settingSlice";
import { showToast } from "@/store/slices/toastSlice";

const Session = () => {
  const settings = useSelector(({ settings }) => settings);
  const dispatch = useDispatch();
  const {
    handleSubmit,
    control,
    formState: { errors, dirtyFields },
    reset,
    setValue,
  } = useForm();

  useEffect(() => {
    const {
      session_display_documents,
      session_default_document,
      archive_collection,
    } = settings;
    reset({
      session_display_documents,
      session_default_document,
      archive_collection,
    });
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
      <PageHeader title="Session Settings" />
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormItem
          component="select"
          name="session_display_documents"
          options={DocumentTypes}
          label="Documents to display"
          description="Choose the types of documents you would like to display below the video player on sessions (the agenda is always displayed)."
          control={control}
          errors={errors}
          multiple
          setValue={setValue}
        />
        <FormItem
          component="select"
          name="session_default_document"
          options={DocumentTypes}
          label="Default document"
          description="Select the type of document that should load initially."
          control={control}
          errors={errors}
        />
        <FormItem
          component="input"
          name="archive_collection"
          label="Archive.org collection ID"
          description="Used to define an archive.org collection for session backup."
          control={control}
          errors={errors}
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

export default Session;
