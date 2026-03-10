import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import { MinuteService } from "@/services";

const Draft = () => {
  const { id: sessionId } = useParams();
  const {
    client: {
      domain: { domain },
    },
  } = useSelector(({ user }) => user);
  const [cuePoints, setCuePoints] = useState([]);

  useEffect(() => {
    MinuteService.list(sessionId).then((res) => {
      setCuePoints(res.data);
    });
  }, []);

  const renderCuePoints = (items) =>
    items.map(({ id, content, seconds_start, children }) => (
      <div className="border border-gray-300 bg-blue-100 p-3" key={id}>
        <a
          href={`https://${domain}/sessions/${sessionId}?embedInPoint=${seconds_start}`}
          className="text-red-500 underline"
        >
          {content}
          {!!children?.length && (
            <div className="mt-3 flex flex-col gap-3 pl-5">
              {renderCuePoints(children)}
            </div>
          )}
        </a>
      </div>
    ));

  return (
    <div className="flex flex-col gap-3 p-6">{renderCuePoints(cuePoints)}</div>
  );
};

export default Draft;
