import React, { Fragment, useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import { Button, Card } from "@/components";
import { AgendaItemService, MinuteService } from "@/services";
import { showToast } from "@/store/slices/toastSlice.js";
import { convertSecsToHrs } from "@/utils/time.js";

const ItemForm = ({ item, parent, fetch, onCancel, currentPlayerSecs }) => {
  const dispatch = useDispatch();
  const [value, setValue] = useState("");
  const [time, setTime] = useState(convertSecsToHrs(currentPlayerSecs || 0));

  useEffect(() => {
    if (item) {
      if (item.content) setValue(item.content);
      if (item.hasOwnProperty("seconds_start")) {
        setTime(convertSecsToHrs(item.seconds_start));
      }
    }
  }, [item]);

  const isCuePoint = !item || "agenda_item" in item;

  const handleTimeChange = (val, type) => {
    val = Number(val);
    if (val < 0) return;
    if ((type === "mins" || type === "secs") && val > 60) return;
    setTime({
      ...time,
      [type]: val,
    });
  };

  const handleSubmit = async () => {
    try {
      if (!item) {
        await MinuteService.create(parent.session, {
          content: value,
          seconds_start: time.hrs * 3600 + time.mins * 60 + time.secs,
          session: parent.session,
          parent: parent.id,
        });
        dispatch(showToast({ message: "Create Success!" }));
      } else {
        if (isCuePoint) {
          await MinuteService.update(item.session, item.id, {
            content: value,
            seconds_start: time.hrs * 3600 + time.mins * 60 + time.secs,
            session: item.session,
          });
        } else {
          await AgendaItemService.update(item.session, item.id, {
            content: value,
            session: item.session,
          });
        }
        dispatch(showToast({ message: "Update Success!" }));
      }
      fetch();
      onCancel();
    } catch (e) {
      dispatch(showToast({ message: "Failed!", type: "error" }));
    }
  };

  const handleSyncTime = () => {
    setTime(convertSecsToHrs(currentPlayerSecs || 0));
  };

  return (
    <div className="p-3 shadow">
      <Card>
        {isCuePoint && (
          <div className="flex justify-end py-1">
            {["hrs", "mins", "secs"].map((attr) => (
              <Fragment key={attr}>
                <input
                  value={String(time[attr]).padStart(2, "0")}
                  type="number"
                  min={0}
                  className="w-8 border-0 bg-transparent p-0 text-2xl [&::-webkit-inner-spin-button]:appearance-none"
                  onChange={(e) => handleTimeChange(e.target.value, attr)}
                />
                {attr !== "secs" && <span className="text-2xl">:</span>}
              </Fragment>
            ))}
          </div>
        )}

        <textarea
          className="w-full"
          rows={4}
          value={value}
          onChange={(e) => setValue(e.target.value)}
        ></textarea>
        <div className="flex justify-end gap-2">
          <Button onClick={onCancel}>Cancel</Button>
          {isCuePoint && <Button onClick={handleSyncTime}>Sync Time</Button>}
          <Button onClick={handleSubmit}>Save</Button>
        </div>
      </Card>
    </div>
  );
};

export default ItemForm;
