import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import { CheckIcon } from "@heroicons/react/24/solid";

import { Button, Card, FormItem, PageHeader } from "@/components";
import { SettingService, YoutubeService } from "@/services";
import { fetchSettings } from "@/store/slices/settingSlice";
import { showToast } from "@/store/slices/toastSlice";
import { me } from "@/store/slices/userSlice";

const Youtube = () => {
  const {
    user: { connection },
    settings,
  } = useSelector(({ user, settings }) => ({
    user,
    settings,
  }));
  const dispatch = useDispatch();
  const [streams, setStreams] = useState([]);
  const {
    handleSubmit,
    control,
    formState: { errors, dirtyFields },
    reset,
  } = useForm();

  useEffect(() => {
    YoutubeService.streamList().then((res) => {
      setStreams(res.data);
    });
  }, []);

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

  const handleDisconnect = () => {
    YoutubeService.disconnect().then(() => {
      dispatch(showToast({ message: "Youtube Disconnected!" }));
      dispatch(me());
      dispatch(fetchSettings());
    });
  };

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

  const captionTypes = [
    {
      label: "HTTP Post",
      value: "closedCaptionsHttpPost",
    },
    {
      label: "Embedded EIA-608 and/or CEA-708 formats",
      value: "closedCaptionsEmbedded",
    },
  ];

  return (
    <>
      <PageHeader title="Youtube Settings" />
      <form onSubmit={handleSubmit(onSubmit)}>
        <Card heading="Google Authentication" className="text-sm">
          {connection.includes("youtube") &&
          settings.youtube_channel_id &&
          settings.youtube_channel_name ? (
            <>
              <span className="mt-1 text-xs leading-5 text-gray-600">
                Authentication is setup for your channel:{" "}
                <a
                  href={`https://www.youtube.com/channel/${settings.youtube_channel_id}`}
                  className="text-blue-800 hover:text-blue-900 hover:underline"
                >
                  {settings.youtube_channel_name}
                </a>
              </span>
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
              <span className="mt-1 text-xs leading-5 text-gray-600">
                Youtube authentication is required.
              </span>
              <p className="mt-2">Status: Inactive</p>
              <a
                className="mt-1 cursor-pointer text-blue-800 hover:underline"
                href="/accounts/youtube/login?process=connect"
              >
                Request Authentication
              </a>
            </>
          )}
          <div className="flex justify-end" onClick={() => {}}>
            <div>
              <span className="font-bold" onClick={() => {}}>
                Terms of Service
              </span>{" "}
              agreement.
            </div>
          </div>
        </Card>
        <Card heading="Events Automation">
          <FormItem
            component="checkbox"
            placeholder="Create Youtube livestream events automatically for new sessions"
            name="youtube_events_auto"
            control={control}
            errors={errors}
          />
          <FormItem
            component="checkbox"
            placeholder="Sync timer with YouTube live events."
            name="youtube_livestream_sync"
            control={control}
            errors={errors}
          />
          <FormItem
            component="checkbox"
            placeholder="Start YouTube events automatically based on the meeting start date / time"
            name="youtube_autostart"
            control={control}
            errors={errors}
          />
          <FormItem
            component="checkbox"
            placeholder="Stop YouTube events automatically based on the meeting end date / time"
            name="youtube_autostop"
            control={control}
            errors={errors}
          />
          <FormItem
            component="select"
            name="youtube_visibility"
            options={visibilityOptions}
            label="Event visibility"
            control={control}
            errors={errors}
          />
          <FormItem
            component="select"
            name="youtube_stream_id"
            options={streams}
            label="Reusable stream"
            placeholder="None"
            control={control}
            errors={errors}
          />
          <FormItem
            component="select"
            name="youtube_caption_type"
            options={captionTypes}
            label="Third party captions"
            placeholder="None"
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

export default Youtube;
