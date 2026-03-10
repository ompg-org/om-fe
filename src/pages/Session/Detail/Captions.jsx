import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { PencilSquareIcon, TableCellsIcon } from "@heroicons/react/24/solid";

import { Button, Spinner, Table } from "@/components";
import { SessionService } from "@/services";

const Captions = ({}) => {
  const { id } = useParams();
  const [captions, setCaptions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    SessionService.captionList(id).then((res) => {
      setLoading(false);
      setCaptions(res.data);
    });
  }, []);

  const syncYoutubeCaptions = () => {
    setLoading(true);
    SessionService.ytCaptionSync(id).then((res) => {
      setLoading(false);
      setCaptions(res.data);
    });
  };

  const exportText = () => {
    let text = "";
    for (const caption of captions) {
      text += caption.text + " ";
    }
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = "caption.txt";
    link.href = url;
    link.click();
  };

  const exportCsv = () => {};

  return (
    <>
      <div className="flex gap-2 pb-2">
        <Button onClick={syncYoutubeCaptions}>
          <PencilSquareIcon
            className="-ml-0.5 mr-1.5 h-5 w-5"
            aria-hidden="true"
          />
          Sync Captions from Youtube
        </Button>
        {!!captions.length && (
          <>
            <Button onClick={exportText}>
              <TableCellsIcon
                className="-ml-0.5 mr-1.5 h-5 w-5"
                aria-hidden="true"
              />
              Export text
            </Button>
            <Button onClick={exportCsv}>
              <TableCellsIcon
                className="-ml-0.5 mr-1.5 h-5 w-5"
                aria-hidden="true"
              />
              Export csv/xls
            </Button>
          </>
        )}
      </div>
      {loading ? (
        <div
          className="flex items-center justify-center"
          style={{ height: 400 }}
        >
          <Spinner className="h-10 w-10 text-black" />
        </div>
      ) : captions.length ? (
        <Table
          columns={[
            {
              key: "text",
              header: "Caption",
            },
            {
              key: "seconds_start",
              header: "Start seconds",
            },
            {
              key: "seconds_end",
              header: "End seconds",
            },
          ]}
          rows={captions}
        />
      ) : (
        <span className="mt-1 text-sm leading-5">
          No captions found. If captions are available for your video on
          Youtube, please try the sync button above.
        </span>
      )}
    </>
  );
};

export default Captions;
