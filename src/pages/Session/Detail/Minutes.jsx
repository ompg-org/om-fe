import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Link, useParams } from "react-router-dom";

import { Squares2X2Icon } from "@heroicons/react/24/outline";
import {
  ArrowDownTrayIcon,
  MinusIcon,
  PencilSquareIcon,
  PlusIcon,
} from "@heroicons/react/24/solid";
import dayjs from "dayjs";

import { Button, FormItem, Modal, Spinner, Table } from "@/components";
import { useModal } from "@/hooks";
import MinuteForm from "@/pages/Session/components/MinuteForm";
import { MinuteService, SessionService } from "@/services";
import { showToast } from "@/store/slices/toastSlice.js";

const Minutes = ({ session, setSession }) => {
  const { id } = useParams();

  const dispatch = useDispatch();
  const [isShow, toggleModal] = useModal();
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm();

  const [cuePoints, setCuePoints] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  const minutesHtmlDocument = session.documents.find(
    (document) => document.type === "html_minutes"
  );

  useEffect(() => {
    fetchMinutes();
  }, []);

  const onSubmit = (data) => {
    MinuteService.bulk_shift(id, data).then((res) => {
      setCuePoints(getTableData(res.data));
      dispatch(showToast({ message: "Update Success!" }));
    });
  };

  const fetchMinutes = () => {
    MinuteService.list(id, { parent: true }).then((res) => {
      setCuePoints(res.data);
      if (isShow) {
        toggleModal();
      }
    });
  };

  const getTableData = (data) => {
    return data.map((item) => ({
      ...item,
      operations: (
        <span
          className="cursor-pointer text-blue-500 hover:text-blue-700 hover:underline"
          onClick={() => {
            setSelected(item);
            toggleModal();
          }}
        >
          edit
        </span>
      ),
    }));
  };

  const dataSource = cuePoints.map((item) => ({
    ...item,
    operations: (
      <span
        className="cursor-pointer text-blue-500 hover:text-blue-700 hover:underline"
        onClick={() => {
          setSelected(item);
          toggleModal();
        }}
      >
        edit
      </span>
    ),
  }));

  const saveDraft = () => {
    SessionService.finalizeMinutes(id).then((res) => {
      setSession(res.data);
      dispatch(
        showToast({
          message:
            "A permanent copy of the minutes has been saved to the session.",
        })
      );
    });
  };

  const publishFinalMinutes = () => {
    SessionService.publishMinutes(id).then((res) => {
      setSession(res.data);
      dispatch(
        showToast({
          message: "Minutes published successfully.",
        })
      );
    });
  };

  const unpublishFinalMinutes = () => {
    SessionService.unpublishMinutes(id).then((res) => {
      setSession(res.data);
      dispatch(
        showToast({
          message: "Minutes unpublished successfully.",
        })
      );
    });
  };

  const downloadMinutesPdf = () => {
    setLoading(true);
    SessionService.downloadMinPdf(id)
      .then((res) => {
        const url = window.URL.createObjectURL(
          new Blob([res.data], { type: "application/pdf" })
        );
        const link = document.createElement("a");
        const fileName = `${session.title}-${dayjs(session.start_date).format(
          "YYYY-MM-DD"
        )}.pdf`;
        link.href = url;
        link.setAttribute("download", fileName);
        link.click();
      })
      .catch(() => {
        dispatch(
          showToast({
            message: "Error while exporting PDF.",
            type: "error",
          })
        );
      })
      .finally(() => setLoading(false));
  };

  const publishVideoIndex = (status) => {
    SessionService.partialUpdate(id, {
      is_index_published: status,
    }).then(() => {
      setSession({ ...session, is_index_published: status });
      const message = `All cuepoints for this session have been ${
        !status ? "un" : ""
      }published.`;
      dispatch(showToast({ message }));
    });
  };

  return (
    <>
      <div className="flex gap-2 pt-2">
        <Link to={`/sessions/${id}/indexing`}>
          <Button>
            <PencilSquareIcon className="-ml-0.5 mr-1.5 h-5 w-5" />
            Visit Indexer
          </Button>
        </Link>
        <Button onClick={() => publishVideoIndex(true)}>
          <PlusIcon className="-ml-0.5 mr-1.5 h-5 w-5" />
          Publish Video Index
        </Button>
        <Button onClick={() => publishVideoIndex(false)}>
          <MinusIcon className="-ml-0.5 mr-1.5 h-5 w-5" />
          Unpublish Video Index
        </Button>
      </div>
      <div className="flex gap-2 border-b border-slate-200 py-4 pt-2">
        <Link to={`/sessions/${id}/minutes/draft`} target="_blank">
          <Button title="Open the current draft minutes in a separate tab.">
            <Squares2X2Icon className="-ml-0.5 mr-1.5 h-5 w-5" />
            View Draft
          </Button>
        </Link>
        <Button
          onClick={saveDraft}
          title="Save the current draft minutes as a permanent copy that can be published."
        >
          <ArrowDownTrayIcon className="-ml-0.5 mr-1.5 h-5 w-5" />
          Save Draft as Final
        </Button>
        {minutesHtmlDocument && minutesHtmlDocument.file && (
          <>
            <a href={minutesHtmlDocument.file} target="_blank">
              <Button title="Open the current final minutes in a separate tab.">
                <Squares2X2Icon className="-ml-0.5 mr-1.5 h-5 w-5" />
                View Final
              </Button>
            </a>
            {!session.is_minutes_live ? (
              <Button
                onClick={publishFinalMinutes}
                title="Publish the final minutes to appear on the session and session listing public pages."
              >
                <PlusIcon className="-ml-0.5 mr-1.5 h-5 w-5" />
                Publish
              </Button>
            ) : (
              <Button
                onClick={unpublishFinalMinutes}
                title="Unpublish the final minutes to remove the from the session and session listing public pages."
              >
                <MinusIcon className="-ml-0.5 mr-1.5 h-5 w-5" />
                Unpublish
              </Button>
            )}
            <Button
              onClick={downloadMinutesPdf}
              title="Download the final minutes in PDF format."
            >
              {loading ? (
                <Spinner className="-ml-0.5 mr-1.5 h-5 w-5 text-black" />
              ) : (
                <ArrowDownTrayIcon className="-ml-0.5 mr-1.5 h-5 w-5" />
              )}
              Export as PDF
            </Button>
          </>
        )}
      </div>
      <div className="mt-4">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex gap-2">
            <FormItem
              classes={{ root: "w-64" }}
              component="input"
              name="seconds"
              type="number"
              label="Shift all indexed items by # seconds *"
              description="Enter the number of seconds to shift indexed items by. For example 10, or -10"
              control={control}
              errors={errors}
            />
            <div>
              <Button type="submit" className="mt-7">
                Shift
              </Button>
            </div>
          </div>
        </form>
      </div>
      <Table
        columns={[
          {
            key: "content",
            header: "Item",
          },
          {
            key: "seconds_start",
            header: "Start",
          },
          {
            key: "parent",
            header: "Parent",
          },
          {
            key: "position",
            header: "Position",
          },
          {
            key: "operations",
            header: "Operations",
          },
        ]}
        rows={dataSource}
      />
      <Modal show={isShow} onClose={toggleModal}>
        <MinuteForm
          minuteId={selected?.id}
          fetch={fetchMinutes}
          minutes={cuePoints}
        />
      </Modal>
    </>
  );
};

export default Minutes;
