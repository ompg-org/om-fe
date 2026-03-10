import { formatTimeFromSecs } from "@/utils/time.js";

const LiveTime = ({ currentPlayerSecs }) => {
  return (
    <div className="flex items-center justify-center border-l border-gray-400 p-5 text-4xl text-gray-400">
      {formatTimeFromSecs(currentPlayerSecs)}
    </div>
  );
};

export default LiveTime;
