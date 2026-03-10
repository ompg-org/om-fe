import { useEffect, useState } from "react";

import { Toggle } from "@/components";
import { SessionService } from "@/services";

const LiveSession = ({ session }) => {
  const { id, is_live, is_minutes_live } = session;
  const [isLive, setIsLive] = useState(false);
  const [isMinutesLive, setIsMinutesLive] = useState(false);

  useEffect(() => {
    setIsLive(is_live);
    setIsMinutesLive(is_minutes_live);
  }, [is_live, is_minutes_live]);

  const setLive = (val) => {
    SessionService.partialUpdate(id, {
      is_live: val,
    }).then(() => setIsLive(val));
  };

  const setMinutesLive = (val) => {
    SessionService.partialUpdate(id, {
      is_minutes_live: val,
    }).then(() => setIsMinutesLive(val));
  };

  return (
    <div className="flex flex-col gap-2">
      <div
        className="flex bg-white"
        title="Use this toggle to activate the live button to this session on the front page of your public site or embed."
      >
        <div className="flex w-48 items-center border border-gray-400 p-2">
          <span>Show live on site:</span>
        </div>
        <div className="flex items-center border border-l-0 border-gray-400 p-2">
          <Toggle enabled={isLive} setEnabled={setLive} />
        </div>
      </div>
      <div
        className="flex bg-white"
        title="Use this toggle to publically show minutes for this session."
      >
        <div className="flex w-48 items-center border border-gray-400 p-2">
          <span>Publish minutes:</span>
        </div>
        <div className="flex items-center border border-l-0 border-gray-400 p-2">
          <Toggle enabled={isMinutesLive} setEnabled={setMinutesLive} />
        </div>
      </div>
    </div>
  );
};

export default LiveSession;
