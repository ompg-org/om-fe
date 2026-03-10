import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";

import dayjs from "dayjs";

import { Button, FormItem, Spinner } from "@/components";
import { CategoryService, ProviderService } from "@/services";

const SelectMeeting = ({ provider, accountId, onSelect }) => {
  const [loading, setLoading] = useState(true);
  const [meetings, setMeetings] = useState([]);
  const [categories, setCategories] = useState([]);

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (accountId) {
      setLoading(true);
      ProviderService.meetingList(provider.value, accountId)
        .then((res) => {
          setMeetings(res.data);
        })
        .finally(() => setLoading(false));
    }
  }, [accountId]);

  useEffect(() => {
    CategoryService.list().then((res) => {
      setCategories(
        res.data.map((cat) => ({ label: cat.name, value: cat.id }))
      );
    });
  }, []);

  const reviewData = ({ category, meeting }) => {
    const meetingData = meetings.find(({ id }) => id === Number(meeting));
    onSelect({ category, meeting: meetingData });
  };

  if (loading) {
    return (
      <div className="text-center">
        <Spinner className="-ml-0.5 mr-1.5 h-5 w-5 text-black" />
      </div>
    );
  }

  return (
    <>
      {meetings.length ? (
        <form onSubmit={handleSubmit(reviewData)}>
          <FormItem
            component="select"
            name="meeting"
            options={meetings.map(({ id, name }) => ({
              label: name,
              value: id,
            }))}
            label={`Select a meeting from ${provider?.label}`}
            control={control}
            errors={errors}
            rules={{
              required: "Must select a meeting",
            }}
          />
          <FormItem
            component="select"
            name="category"
            options={categories}
            label="Select the category this meeting should be imported into"
            control={control}
            errors={errors}
            rules={{
              required: "Must select a category",
            }}
          />
          <Button variant="default" type="submit">
            Review Meeting
          </Button>
        </form>
      ) : (
        <span>
          No meetings were found in your account. Please make sure the account
          ID is correct in agenda settings.
        </span>
      )}
    </>
  );
};

export default SelectMeeting;
