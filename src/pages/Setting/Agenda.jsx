import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import { CheckIcon } from "@heroicons/react/24/solid";

import { Button, Card, FormItem, PageHeader } from "@/components";
import { AgendaProviders, DocumentTypes } from "@/config/constants";
import { GDriveService, SettingService } from "@/services";
import { fetchSettings } from "@/store/slices/settingSlice";
import { showToast } from "@/store/slices/toastSlice";
import { me } from "@/store/slices/userSlice";

const Agenda = () => {
  const {
    user: { connection },
    settings,
  } = useSelector(({ user, settings }) => ({
    user,
    settings,
  }));
  const dispatch = useDispatch();
  const {
    handleSubmit,
    control,
    formState: { errors, dirtyFields },
    reset,
    watch,
  } = useForm();

  useEffect(() => {
    reset({
      ...settings,
      agenda_provider: watch("agenda_provider"),
    });
  }, [settings]);

  const ruleOptions = [
    {
      label: "Group by Bill: HB, SB, SCR, etc",
      value: "bills",
    },
    {
      label: "a, ab, 1, 12, I, II, III -- followed by ), or .",
      value: "default",
    },
    {
      label:
        "a, ab, 1, 12, I, II, III -- followed by ), or ., OR item 1, item 2..",
      value: "item",
    },
    {
      label:
        "a, ab, 1, 12, I, II, III -- followed by ), or . and preceded by time in format 6:30 PM",
      value: "time",
    },
    {
      label:
        "a, ab, 1, 12, I, II, III -- followed by ), or ., or an all capitalized line preceded by time in format 6:30",
      value: "time2",
    },
    {
      label: "a, ab, 1, 12, I, II, III, 1A, A1 -- followed by ), or .",
      value: "time3",
    },
  ];

  const parsingOptions = [
    {
      label: "Standard",
      value: 1,
    },
    {
      label: "Alternate 1",
      value: 2,
    },
    {
      label: "Alternate 2",
      value: 3,
    },
    {
      label: "OCR",
      value: 4,
    },
  ];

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

  const handleDisconnect = () => {
    GDriveService.disconnect().then(() => {
      dispatch(showToast({ message: "Google Drive Disconnected!" }));
      dispatch(me());
    });
  };

  return (
    <>
      <PageHeader title="Agenda Settings" />
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormItem
          component="select"
          name="agenda_document_type"
          options={DocumentTypes}
          label="Document type to parse for agenda items"
          description="Multiple documents can be attached to a session. By default the system will parse the agenda type for items to stamp, but you can choose an alternative here."
          control={control}
          errors={errors}
        />
        <FormItem
          component="input"
          name="agenda_start_marker"
          label="Start marker for agenda parsing:"
          description="When pulling agenda items from documents, start after the text included here. Multiple start points can be included by separating them with a comma."
          control={control}
          errors={errors}
        />
        <FormItem
          component="input"
          name="agenda_end_marker"
          label="End marker for agenda parsing:"
          description="When pulling agenda items from documents, end after the text included here. Multiple end points can be included by separating them with a comma."
          control={control}
          errors={errors}
        />
        <FormItem
          component="select"
          name="agenda_rule"
          options={ruleOptions}
          placeholder="None - every line included"
          label="Select a rule to break your agenda into segments that can be time stamped"
          description="By default each line of your agenda document will be available in the agenda time stamper. Depending on how your agenda items are organized in the document you may be able to save time by choosing a more specific rule."
          control={control}
          errors={errors}
        />
        <FormItem
          component="select"
          name="agenda_parser"
          options={parsingOptions}
          label="PDF parsing mode"
          description="These modes only apply to pdf processing, not Google Drive. In most cases the standard parser should suffice. If you are having trouble with spacing or other formatting issues try the alternate modes. If none of the modes work please reach out to support@ompnetwork.org"
          control={control}
          errors={errors}
        />
        <Card heading="Agenda Provider">
          <span className="mt-1 text-xs leading-5 text-gray-600">
            If you are using one of our supported third party agenda providers
            you may enable it here for improved integration.
          </span>
          <FormItem
            component="select"
            name="agenda_provider"
            options={AgendaProviders}
            label=""
            control={control}
            errors={errors}
          />
          {AgendaProviders.map(
            (option) =>
              watch("agenda_provider") === option.value && (
                <Card heading={option.label}>
                  <FormItem
                    component="checkbox"
                    placeholder="Enable this provider"
                    name={`${option.value}_provider`}
                    control={control}
                    errors={errors}
                  />
                  {option.value !== "google_drive" && (
                    <FormItem
                      component="input"
                      name={`${option.value}${
                        option.type === "url" ? "_url" : "_id"
                      }`}
                      label={`${
                        option.type === "url"
                          ? option.label + " URL"
                          : "Account ID"
                      }`}
                      control={control}
                      errors={errors}
                    />
                  )}
                  {option.value === "google_drive" ? (
                    connection.includes("google_drive") ? (
                      <>
                        <p className="mt-2">Status: Active</p>
                        <p
                          className="mt-1 cursor-pointer text-blue-800 hover:underline"
                          onClick={handleDisconnect}
                        >
                          Clear Authentication
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="mt-2">Status: Inactive</p>
                        <a
                          className="mt-1 cursor-pointer text-blue-800 hover:underline"
                          href="/accounts/google_drive/login?process=connect"
                        >
                          Request Authentication
                        </a>
                      </>
                    )
                  ) : null}
                </Card>
              )
          )}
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

export default Agenda;
