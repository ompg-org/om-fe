import React, { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { CheckIcon, PlusIcon, TrashIcon } from "@heroicons/react/24/solid";
import dayjs from "dayjs";

import { Button, Card, FormItem, Panel } from "@/components";
import { DocumentTypes } from "@/config/constants";
import { useConfirm } from "@/contexts";
import { CategoryService, SessionService, YoutubeService } from "@/services";
import { showToast } from "@/store/slices/toastSlice";

const visibilityOptions = [
  {
    label: "Public",
    value: "public",
  },
  {
    label: "Unlisted",
    value: "unlisted",
  },
];

const SessionForm = ({ session, setSession }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const confirm = useConfirm();
  const [streams, setStreams] = useState([]);

  useEffect(() => {
    YoutubeService.streamList().then((res) => {
      setStreams(res.data);
    });
  }, []);

  const {
    handleSubmit,
    control,
    setValue,
    setError,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      start_date: dayjs().format("YYYY-MM-DD"),
      start_time: dayjs().format("HH:mm"),
      end_date: dayjs().format("YYYY-MM-DD"),
      end_time: dayjs().format("HH:mm"),
      documents: [
        {
          type: "agenda",
          file: null,
          link: "",
          ext_id: "",
          ext_agenda_item_id: "",
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "documents",
  });

  useEffect(() => {
    if (session) {
      reset({
        ...session,
        category: session.category?.id,
        start_date: dayjs(session.start_date).format("YYYY-MM-DD"),
        start_time: dayjs(session.start_date).format("HH:mm"),
        end_date:
          session.end_date && dayjs(session.end_date).format("YYYY-MM-DD"),
        end_time: session.end_date && dayjs(session.end_date).format("HH:mm"),
      });
    }
  }, [session]);

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    CategoryService.list().then((res) => {
      setCategories(
        res.data.map((cat) => ({ label: cat.name, value: cat.id }))
      );
    });
  }, []);

  const onSubmit = (data) => {
    data["start_date"] = new Date(
      `${data["start_date"]} ${data["start_time"]}`
    );

    if (data["end_date"] && data["end_time"]) {
      data["end_date"] = new Date(`${data["end_date"]} ${data["end_time"]}`);
    } else {
      data["end_date"] = null;
    }

    // exclude empty documents
    data["documents"] = data["documents"].filter((doc) => doc.file || doc.link);

    const formData = new FormData();
    for (const [index, document] of data["documents"].entries()) {
      if (document["file"] && document["file"] instanceof File)
        formData.append(`document[${index}]`, document["file"]);
    }
    formData.append("data", JSON.stringify(data));

    const id = watch("id");
    if (id) {
      SessionService.update(id, formData)
        .then((res) => {
          dispatch(showToast({ message: "Update Success!" }));
          setSession(res.data);
          navigate(`/sessions/${res.data.id}`);
        })
        .catch(() => {
          dispatch(showToast({ message: "Update Failed!", type: "error" }));
        });
    } else {
      SessionService.create(formData)
        .then((res) => {
          dispatch(showToast({ message: "Create Success!" }));
          navigate(`/sessions/${res.data.id}`);
        })
        .catch(() => {
          dispatch(showToast({ message: "Creation Failed!", type: "error" }));
        });
    }
  };

  const deleteSession = () => {
    confirm({ content: "This action cannot be undone." }).then(() => {
      SessionService.delete(session?.id)
        .then(() => {
          dispatch(showToast({ message: "Delete Success!" }));
          navigate("/sessions");
        })
        .catch(() => {
          dispatch(showToast({ message: "Delete Failed!", type: "error" }));
        });
    });
  };

  const addDocument = () => {
    append({
      type: "agenda",
      file: null,
      link: "",
      ext_id: "",
      ext_agenda_item_id: "",
    });
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormItem
          component="input"
          name="title"
          label="Title *"
          type="text"
          control={control}
          rules={{
            required: "Title is required",
          }}
          errors={errors}
        />
        <Card heading="Meeting Start Date *">
          <div className="grid grid-cols-2 gap-2">
            <FormItem
              component="input"
              name="start_date"
              label="Date *"
              type="date"
              control={control}
              rules={{
                required: "Start Date is required",
              }}
              description="E.g 01/01/2000"
              errors={errors}
            />
            <FormItem
              component="input"
              name="start_time"
              label="Time *"
              type="time"
              step="900"
              control={control}
              rules={{
                required: "Start Time is required",
              }}
              description="E.g 12:00 AM"
              errors={errors}
            />
          </div>
        </Card>
        <Card heading="Meeting End Date" className="my-4">
          <div className="grid grid-cols-2 gap-2">
            <FormItem
              component="input"
              name="end_date"
              label="Date"
              type="date"
              control={control}
              description="E.g 01/01/2000"
              errors={errors}
            />
            <FormItem
              component="input"
              name="end_time"
              label="Time"
              type="time"
              control={control}
              description="E.g 12:00 AM"
              errors={errors}
              rules={{
                validate: (val) => {
                  if (!watch("end_date") && val) {
                    return "Must select End Date first";
                  } else if (watch("end_date") && !val) {
                    return "End Time is required";
                  }
                },
              }}
            />
          </div>
        </Card>
        <FormItem
          component="select"
          name="category"
          options={categories}
          label="Category"
          placeholder="Select Category"
          control={control}
          errors={errors}
          rules={{
            required: "Category is required",
          }}
        />
        <FormItem
          component="input"
          name="video_url"
          label="Video Url"
          type="text"
          description={
            <span>
              Paste your YouTube link here.{" "}
              <b>
                If you have enabled the beta setting "Create Youtube livestream
                events automatically for new sessions" this field will be
                auto-filled after the live event is created.
              </b>
            </span>
          }
          control={control}
          errors={errors}
        />
        <label className="mb-1 block text-sm font-medium leading-6 text-gray-900">
          Documents
        </label>
        {fields.map((item, index) => (
          <Panel key={item.id} className="my-4">
            <FormItem
              component="select"
              name={`documents.${index}.type`}
              options={DocumentTypes}
              label="Type"
              defaultValue="Agenda"
              control={control}
              errors={errors}
            />
            <FormItem
              component="file"
              name={`documents.${index}.file`}
              label="Upload"
              description
              control={control}
              setValue={setValue}
              setError={setError}
              errors={errors}
              watch={watch}
            />
            <FormItem
              component="input"
              name={`documents.${index}.link`}
              label="Link"
              control={control}
              errors={errors}
            />
            <FormItem
              component="input"
              name={`documents.${index}.ext_id`}
              label="External ID"
              control={control}
              errors={errors}
            />
            <FormItem
              component="input"
              name={`documents.${index}.ext_agenda_item_id`}
              label="External Agenda Item ID"
              control={control}
              errors={errors}
            />
            <Button variant="danger" onClick={() => remove(index)}>
              <TrashIcon className="h-5 w-5" /> Remove
            </Button>
          </Panel>
        ))}

        <Button variant="info" onClick={addDocument} className="mb-4">
          <PlusIcon className="h-5 w-5" /> Add another item
        </Button>

        <FormItem
          component="rich-input"
          name="summary"
          label="Summary"
          description="Leave blank to use trimmed value of full text as the summary."
          control={control}
          errors={errors}
        />
        <FormItem
          component="rich-input"
          name="description"
          label="Description"
          control={control}
          errors={errors}
        />
        <Card heading="Events Automation" className="my-4">
          <FormItem
            component="checkbox"
            placeholder="Use default global settings"
            defaultValue={true}
            name="use_yt_default"
            control={control}
          />
          {!watch("use_yt_default") && (
            <div className="rounded border p-4">
              {!watch("id") && (
                <FormItem
                  component="checkbox"
                  placeholder="Create a YouTube livestream event for this session?"
                  name="youtube_events_auto"
                  defaultValue={true}
                  control={control}
                  errors={errors}
                />
              )}
              <FormItem
                component="checkbox"
                placeholder="Automatically start the YouTube event for this session based on the meeting start time?"
                name="youtube_autostart"
                defaultValue={true}
                control={control}
                errors={errors}
              />
              <FormItem
                component="checkbox"
                placeholder="Automatically stop the YouTube event for this session based on the meeting end time?"
                name="youtube_autostop"
                defaultValue={true}
                control={control}
                errors={errors}
              />
              {!watch("id") && (
                <>
                  <FormItem
                    component="select"
                    name="youtube_visibility"
                    defaultValue="public"
                    options={visibilityOptions}
                    label="Event visibility"
                    control={control}
                    errors={errors}
                  />
                  <FormItem
                    component="select"
                    name="youtube_stream_id"
                    options={streams}
                    placeholder="None"
                    label="Reusable stream"
                    control={control}
                    errors={errors}
                  />
                </>
              )}
            </div>
          )}
        </Card>
        <div className="flex gap-1">
          <Button variant="success" type="submit">
            <CheckIcon
              className="-ml-0.5 mr-1.5 h-5 w-5 text-white"
              aria-hidden="true"
            />{" "}
            Save
          </Button>
          {session && (
            <Button variant="danger" onClick={deleteSession}>
              <TrashIcon
                className="-ml-0.5 mr-1.5 h-5 w-5 text-white"
                aria-hidden="true"
              />{" "}
              Delete
            </Button>
          )}
        </div>
      </form>
    </>
  );
};

export default SessionForm;
