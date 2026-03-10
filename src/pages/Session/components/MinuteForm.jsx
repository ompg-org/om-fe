import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";

import { CheckIcon, TrashIcon } from "@heroicons/react/24/solid";

import { Button, Card, FormItem } from "@/components";
import { MinuteService } from "@/services";
import { showToast } from "@/store/slices/toastSlice";

const MinuteForm = ({ minuteId: id, minutes, fetch }) => {
  const { id: sessionId } = useParams();
  const dispatch = useDispatch();
  const {
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    MinuteService.get(sessionId, id).then((res) => {
      reset(res.data);
    });
  }, []);

  const onSubmit = (data) => {
    MinuteService.update(sessionId, data.id, data).then(() => {
      dispatch(showToast({ message: "Update Success!" }));
      fetch();
    });
  };

  const deleteMinute = () => {
    MinuteService.delete(sessionId, id).then(() => {
      dispatch(showToast({ message: "Delete Success!" }));
      fetch();
    });
  };

  return (
    <>
      <Card heading="Edit Minute">
        <form onSubmit={handleSubmit(onSubmit)}>
          <FormItem
            component="textarea"
            name="content"
            label="Description"
            type="text"
            control={control}
            rules={{
              required: "Description is required",
            }}
            errors={errors}
            classes={{ root: "mb-1" }}
          />
          <FormItem
            component="input"
            name="seconds_start"
            type="number"
            label="Seconds Start"
            control={control}
            errors={errors}
            classes={{ root: "mb-1" }}
          />
          <FormItem
            component="input"
            name="seconds_end"
            type="number"
            label="Seconds End"
            control={control}
            errors={errors}
            classes={{ root: "mb-1" }}
          />
          <FormItem
            component="input"
            name="position"
            type="number"
            label="Position"
            control={control}
            errors={errors}
            classes={{ root: "mb-1" }}
          />
          <FormItem
            component="select"
            name="parent"
            options={minutes
              .filter(
                (min) =>
                  min.id !== id &&
                  !watch("children")
                    ?.map((child) => child.id)
                    .includes(min.id)
              )
              .map(({ id, content }) => ({
                label: `${content} (${id})`,
                value: id,
              }))} // exclude self/children
            label="Parent ID"
            placeholder="-- Select Parent --"
            control={control}
            errors={errors}
            classes={{ root: "mb-1" }}
          />
          <FormItem
            component="input"
            name="agenda_item"
            type="number"
            label="Agenda Item ID"
            control={control}
            errors={errors}
            classes={{ root: "mb-1" }}
          />
          <FormItem
            component="input"
            name="ext_id"
            type="number"
            label="External ID"
            control={control}
            errors={errors}
          />
          <Button variant="success" type="submit">
            <CheckIcon className="-ml-0.5 mr-1.5 h-5 w-5" aria-hidden="true" />{" "}
            Save
          </Button>
          <Button variant="danger" onClick={deleteMinute} className="ml-1">
            <TrashIcon className="-ml-0.5 mr-1.5 h-5 w-5" aria-hidden="true" />
            Delete
          </Button>
        </form>
      </Card>
    </>
  );
};

export default MinuteForm;
