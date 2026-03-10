import React, { Fragment, useEffect, useRef, useState } from "react";
import ReactPlayer from "react-player/youtube";

import clsx from "clsx";
import dayjs from "dayjs";

import { PdfReader } from "@/components";
import { DocumentTypes } from "@/config/constants";
import { MinuteService } from "@/services";
import { getLabelFromValue } from "@/utils";

const View = ({ session }) => {
  const [videoIndexes, setVideoIndexes] = useState([]);
  const { id, category, video_url, documents, end_date, is_index_published } =
    session;
  const playerRef = useRef(null);

  useEffect(() => {
    if (is_index_published) {
      MinuteService.list(id).then((res) => {
        setVideoIndexes(res.data);
      });
    }
  }, [is_index_published]);

  const seekVideo = (seekPoint) => {
    const player = playerRef.current?.getInternalPlayer();
    if (!player) return;
    player.seekTo(Number(seekPoint));
    player.playVideo();
  };

  return (
    <>
      {video_url && (
        <div
          className={clsx("flex bg-gray-800", !videoIndexes.length && "w-fit")}
        >
          <ReactPlayer
            ref={playerRef}
            url={video_url}
            controls
            style={{ flexShrink: 0 }}
          />
          {!!videoIndexes.length && (
            <div
              className="flex w-full flex-col overflow-y-scroll p-2 text-gray-100"
              style={{ height: "360px" }}
            >
              {videoIndexes.map((index) => (
                <div
                  key={index.id}
                  className="cursor-pointer p-2 hover:bg-gray-500"
                  onClick={() => seekVideo(index.seconds_start)}
                >
                  {index.content}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="py-2">
        <span className="font-medium">Category</span>: {category?.name}
      </div>
      <div className="h-full border-b-2 py-2">
        <p>
          <span className="font-medium">Documents:</span>
        </p>
        {documents?.map((document) => (
          <Fragment key={document.id}>
            <p>{getLabelFromValue(document.type, DocumentTypes)}</p>
            {document.file && document.type !== "html_minutes" && (
              <div style={{ height: 800 }}>
                <PdfReader key={document.id} file={document.file} />
              </div>
            )}
            {document.file && document.type === "html_minutes" && (
              <a
                key={document.id}
                href={document.file}
                target="_blank"
                className="break-all text-blue-700 hover:underline"
              >
                {document.file}
              </a>
            )}
            {document.link && document.link.includes(".pdf") && (
              <iframe
                key={document.id}
                src={`${document.link}#navpanes=0`}
                width="100%"
                height="600"
                className="border-2 border-gray-700"
              />
            )}
            {document.link &&
              !document.link.includes(".pdf") &&
              !(
                document.type === "interactive_html_agenda" ||
                document.type === "agenda"
              ) && (
                <a
                  key={document.id}
                  href={document.link}
                  target="_blank"
                  className="break-all text-blue-700 hover:underline"
                >
                  {document.link}
                </a>
              )}
            {document.link &&
              !document.link.includes(".pdf") &&
              (document.type === "interactive_html_agenda" ||
                document.type === "agenda") && (
                <iframe
                  key={document.id}
                  src={document.link}
                  width="100%"
                  height="600"
                  className="border-2 border-gray-700"
                />
              )}
          </Fragment>
        ))}
      </div>
      {end_date && (
        <div className="pt-3">
          <p className="font-medium">Meeting End Date:</p>
          <p>{dayjs(end_date).format("dddd, MMMM D, YYYY h:mm A")}</p>
        </div>
      )}
    </>
  );
};

export default View;
