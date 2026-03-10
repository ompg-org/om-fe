import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { InboxArrowDownIcon } from "@heroicons/react/24/solid";
import clsx from "clsx";
import dayjs from "dayjs";

import { Button, FormItem, Table } from "@/components";
import { ProviderService, SessionService } from "@/services/index.js";
import { showToast } from "@/store/slices/toastSlice.js";
import { getDocumentTypeByProvider } from "@/utils/file.js";

const ReviewMeeting = ({ provider, accountId, meeting, category }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [agendaItems, setAgendaItems] = useState([]);
  const [documents, setDocuments] = useState([]);
  const {
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm();

  useEffect(() => {
    const { id, name, start_date, agenda_items, documents } = meeting;
    reset({
      title: name,
      date: dayjs(start_date).format("YYYY-MM-DD"),
      time: dayjs(start_date).format("HH:mm:ss"),
    });
    if (agenda_items) {
      setAgendaItems(agenda_items);
      setDocuments(documents);
    } else {
      if (provider.value === "destiny") {
        setDocuments([
          {
            type: "Interactive HTML Agenda",
            url: `https://public.destinyhosted.com/agenda_publish.cfm?id=${accountId}&mt=ALL&get_month=${dayjs(
              start_date
            ).format("MM")}&get_year=${dayjs(start_date).format(
              "YYYY"
            )}&dsp=ag&seq=${id}`,
          },
        ]);
      }

      ProviderService.meetingDetail(provider.value, accountId, id)
        .then((res) => {
          setAgendaItems(res.data.agenda_items);
        })
        .finally(() => {});
    }
  }, [meeting, accountId]);

  const onSubmit = (value) => {
    const data = {
      title: value["title"],
      category,
      start_date: new Date(`${value["date"]} ${value["time"]}`),
      use_yt_default: true,
    };

    // documents
    data["documents"] = documents.map((document) => {
      const type = getDocumentTypeByProvider(provider.value, document.type);
      return {
        type,
        link: document.url,
      };
    });

    // agenda items
    data["agenda_items"] = agendaItems;
    // provider
    data["provider"] = provider.value;

    const formData = new FormData();
    formData.append("data", JSON.stringify(data));
    SessionService.create(formData)
      .then((res) => {
        dispatch(
          showToast({
            message: "Import Success!",
            description: res.data.message,
          })
        );
        navigate(`/sessions/${res.data.id}`);
      })
      .catch(() => {
        dispatch(showToast({ message: "Import Failed!", type: "error" }));
      });
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormItem
          component="input"
          name="title"
          label="Title"
          type="text"
          control={control}
          rules={{
            required: true,
          }}
          errors={errors}
        />
        <FormItem
          component="input"
          name="date"
          label="Date"
          type="date"
          control={control}
          rules={{
            required: true,
          }}
          description="E.g 01/01/2000"
          errors={errors}
        />
        <FormItem
          component="input"
          name="time"
          label="Time"
          type="time"
          control={control}
          rules={{
            required: true,
          }}
          description="E.g 3:17am"
          errors={errors}
        />
        <div className="pb-2">
          <span className="font-medium">Documents</span>
          <Table
            columns={[
              {
                key: "type",
                header: "Type",
                sort: false,
              },
              {
                key: "url",
                header: "Link",
                sort: false,
              },
            ]}
            rows={documents}
          />
        </div>
        {!!agendaItems && !!agendaItems.length && (
          <div className="py-2">
            <div className="mb-2 font-medium">Agenda Items</div>
            {agendaItems.map((item, index) => (
              <div
                className={clsx(index % 2 === 0 && "bg-gray-100", "p-2")}
                key={index}
                dangerouslySetInnerHTML={{ __html: item }}
              ></div>
            ))}
          </div>
        )}
        <div className="mt-4">
          <Button variant="warning" type="submit">
            <InboxArrowDownIcon className="-ml-0.5 mr-1.5 h-5 w-5" />
            Import Session
          </Button>
        </div>
      </form>
    </>
  );
};

export default ReviewMeeting;
