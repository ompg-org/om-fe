import React from "react";
import { useDispatch } from "react-redux";

import { Menu } from "@headlessui/react";
import { VideoCameraIcon } from "@heroicons/react/24/outline";
import {
  ArrowPathIcon,
  Cog8ToothIcon,
  PencilIcon,
  PlusIcon,
  TrashIcon,
} from "@heroicons/react/24/solid";

import { Button } from "@/components";
import { useConfirm } from "@/contexts";
import { AgendaItemService, MinuteService } from "@/services";
import { showToast } from "@/store/slices/toastSlice.js";
import { formatTimeFromSecs } from "@/utils/time.js";

const ItemAction = ({ item, onEdit, onAdd, fetch, currentPlayerSecs }) => {
  const confirm = useConfirm();
  const dispatch = useDispatch();
  const isAgendaItem = "agenda" in item;

  const { id, content, session, recorded, seconds_start } = item;

  const handleDelete = () => {
    const service = isAgendaItem ? AgendaItemService : MinuteService;
    confirm().then(() => {
      service.delete(session, id).then(() => {
        dispatch(showToast({ message: "Delete Success!" }));
        fetch();
      });
    });
  };

  const handleRecord = () => {
    MinuteService.create(session, {
      agenda_item: id,
      content,
      session,
      seconds_start: currentPlayerSecs,
    }).then(() => {
      dispatch(showToast({ message: "Record Success!" }));
      fetch();
    });
  };

  const handleSyncTime = () => {
    MinuteService.update(session, id, {
      seconds_start: currentPlayerSecs,
    }).then(() => {
      dispatch(showToast({ message: "Sync Success!" }));
      fetch();
    });
  };

  return isAgendaItem ? (
    <div className="flex items-baseline gap-1">
      <Button onClick={handleRecord} disabled={recorded}>
        <VideoCameraIcon className="-ml-0.5 mr-1.5 h-5 w-5" />
        {recorded ? "Recorded" : "Record"}
      </Button>
      <Menu as="div" className="relative inline-block text-left">
        <Menu.Button>
          <Cog8ToothIcon className="h-5 w-5" />
        </Menu.Button>
        <Menu.Items className="absolute right-0 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none">
          <Menu.Item>
            <Button className="flex w-32 justify-end border-0" onClick={onEdit}>
              <PencilIcon className="-ml-0.5 mr-1.5 h-5 w-5" />
              Edit Item
            </Button>
          </Menu.Item>
          <Menu.Item>
            <Button
              className="flex w-32 justify-end border-0"
              onClick={handleDelete}
            >
              <TrashIcon className="-ml-0.5 mr-1.5 h-5 w-5" />
              Delete Item
            </Button>
          </Menu.Item>
        </Menu.Items>
      </Menu>
    </div>
  ) : (
    <div className="flex flex-col items-end gap-2">
      <div className="flex items-center gap-1">
        <div
          className="cursor-pointer rounded-full border border-gray-700 p-1"
          onClick={handleSyncTime}
        >
          <ArrowPathIcon className="h-3 w-3" />
        </div>
        <div className="flex items-center justify-center text-xl text-gray-400">
          {formatTimeFromSecs(seconds_start)}
        </div>
        <Menu as="div" className="relative inline-block text-left">
          <Menu.Button>
            <Cog8ToothIcon className="h-5 w-5" />
          </Menu.Button>
          <Menu.Items className="absolute right-0 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none">
            <Menu.Item>
              <Button
                className="flex w-32 justify-end border-0"
                onClick={onEdit}
              >
                <PencilIcon className="-ml-0.5 mr-1.5 h-5 w-5" />
                Edit Item
              </Button>
            </Menu.Item>
            <Menu.Item>
              <Button
                className="flex w-32 justify-end border-0"
                onClick={handleDelete}
              >
                <TrashIcon className="-ml-0.5 mr-1.5 h-5 w-5" />
                Delete Item
              </Button>
            </Menu.Item>
          </Menu.Items>
        </Menu>
      </div>
      <Button variant="default" className="text-sm" onClick={onAdd}>
        <PlusIcon className="h-4 w-4" /> Add Note
      </Button>
    </div>
  );
};

export default ItemAction;
