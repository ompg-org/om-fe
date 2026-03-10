import React, { useEffect, useRef, useState } from "react";
import ReactPlayer from "react-player/youtube";

import { ArrowPathIcon, PlayCircleIcon } from "@heroicons/react/24/outline";
import { XMarkIcon } from "@heroicons/react/24/solid";
import clsx from "clsx";
import dayjs from "dayjs";

import { Button } from "@/components";
import { useConfirm } from "@/contexts";
import { SessionService } from "@/services";

const LiveEvent = ({ session, setSession, setCurrentPlayerSecs }) => {
  const { id, video_url, is_live } = session;
  const confirm = useConfirm();
  const [broadcastStatus, setBroadcastStatus] = useState("");
  const [streamStatus, setStreamStatus] = useState("");
  const [actualStartTime, setActualStartTime] = useState();
  const [showPlayer, setShowPlayer] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const player = useRef(null);

  useEffect(() => {
    fetchYTLiveStatus();
  }, []);

  useEffect(() => {
    let timer;
    if (broadcastStatus === "liveStarting") {
      timer = setInterval(() => {
        fetchYTLiveStatus();
      }, 5000);
    } else if (broadcastStatus === "live" && actualStartTime) {
      timer = setInterval(() => {
        setCurrentPlayerSecs(dayjs().diff(actualStartTime, "seconds"));
      }, 1000);
    }
    return () => {
      clearInterval(timer);
    };
  }, [broadcastStatus, actualStartTime]);

  const fetchYTLiveStatus = () => {
    SessionService.ytLiveStatus(id).then((res) => {
      setBroadcastStatus(
        res.data.live_broadcast?.status?.lifeCycleStatus || "inactive"
      );
      setStreamStatus(res.data.live_stream?.status?.streamStatus || "inactive");
      setActualStartTime(res.data.live_broadcast?.snippet?.actualStartTime);
    });
  };

  const handleLiveStart = () => {
    SessionService.ytLiveStart(id).then(() => {
      fetchYTLiveStatus();
    });
  };

  const handleLiveStop = () => {
    confirm({ title: "Are you sure you want to stop?" }).then(() => {
      SessionService.ytLiveStop(id).then(() => {
        fetchYTLiveStatus();
        setCurrentPlayerSecs(0);
        if (is_live) {
          SessionService.partialUpdate(id, {
            is_live: false,
          }).then(() => setSession({ ...session, is_live: false }));
        }
      });
    });
  };

  const handleClosePlayer = () => {
    setShowPlayer(false);
    setIsPlaying(false);
  };

  const handleProgress = ({ playedSeconds }) => {
    setCurrentPlayerSecs(Math.round(playedSeconds));
  };

  const playerIndexDisabled =
    !video_url ||
    (broadcastStatus !== "complete" && broadcastStatus !== "inactive");

  return (
    <div className="flex gap-2">
      <div className="flex bg-white">
        <div className="relative flex w-80 flex-col justify-center gap-2 border border-gray-400 p-2 pr-16">
          <div className="flex justify-between">
            <span>YouTube Broadcast:</span>
            <span className="capitalize">{broadcastStatus}</span>
          </div>
          <div className="flex justify-between">
            <span>Encoder Stream:</span>
            <span className="capitalize">{streamStatus}</span>
          </div>
          <div className="absolute right-1 top-1 rounded-full border border-gray-700 p-1">
            <ArrowPathIcon
              className="h-3 w-3 cursor-pointer"
              title="Get the latest broadcast and encoder stream status from YouTube."
              onClick={fetchYTLiveStatus}
            />
          </div>
        </div>
        <div className="flex items-center border border-l-0 border-gray-400 p-2">
          {broadcastStatus === "live" ? (
            <Button variant="danger" onClick={handleLiveStop}>
              Stop
            </Button>
          ) : (
            <Button
              variant="success"
              disabled={
                !(broadcastStatus === "ready" && streamStatus === "active")
              }
              onClick={handleLiveStart}
              title="In order to start recording the YouTube broadcast and Encoder stream need to be ready. To check for updated status please click the refresh icon."
            >
              Start
            </Button>
          )}
        </div>
      </div>
      <div className="flex items-center">
        <Button
          variant="info"
          disabled={playerIndexDisabled}
          onClick={() => setShowPlayer(true)}
          title={
            playerIndexDisabled
              ? "Indexing using the player is only available after your livestream is complete."
              : "Open the YouTube player to watch and index your completed meeting."
          }
        >
          Player Index <PlayCircleIcon className="-mr-0.5 ml-1.5 h-5 w-5" />
        </Button>
      </div>
      {video_url && (
        <div
          className={clsx(
            "fixed left-0 bottom-0 z-50 flex w-1/2 justify-center bg-gray-200 py-4",
            !showPlayer && "hidden"
          )}
        >
          <XMarkIcon
            className="absolute right-3 h-6 w-6 cursor-pointer"
            onClick={handleClosePlayer}
          />
          <ReactPlayer
            ref={player}
            url={video_url}
            playing={isPlaying}
            width="80%"
            controls
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onProgress={handleProgress}
          />
        </div>
      )}
    </div>
  );
};

export default LiveEvent;
