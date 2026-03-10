import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useParams } from "react-router-dom";

import { Disclosure } from "@headlessui/react";
import { PlayCircleIcon, VideoCameraIcon } from "@heroicons/react/24/outline";
import { MinusIcon, PlusIcon } from "@heroicons/react/24/solid";
import clsx from "clsx";

import { Button } from "@/components";
import {
  Item,
  ItemForm,
  LiveEvent,
  LiveSession,
  LiveTime,
} from "@/pages/Session/Indexing/components";
import { AgendaItemService, MinuteService, SessionService } from "@/services";
import { showToast } from "@/store/slices/toastSlice.js";

const Index = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [session, setSession] = useState(null);
  const [agendaItems, setAgendaItems] = useState([]);
  const [cuePoints, setCuePoints] = useState([]);
  const [isAddCuePoint, setIsAddCuePoint] = useState(false);
  const [currentPlayerSecs, setCurrentPlayerSecs] = useState(0);

  const fetchData = () => {
    Promise.all([AgendaItemService.list(id), MinuteService.list(id)]).then(
      (res) => {
        const agendaItemsResp = res[0].data;
        const cuePointsResp = res[1].data;

        setAgendaItems(
          agendaItemsResp.map((item) => ({
            ...item,
            recorded: !!cuePointsResp.find(
              (point) => point.agenda_item === item.id
            ),
          }))
        );
        setCuePoints(cuePointsResp);
      }
    );
  };

  useEffect(() => {
    SessionService.get(id).then((res) => {
      setSession(res.data);
    });
    fetchData();
  }, []);

  if (!session) return;

  const { title } = session;

  const reOrderCuePoints = (draggedItem, targetItem) => {
    const data = [...cuePoints];
    const draggedIndex = data.findIndex((point) => point.id === draggedItem.id);
    const targetIndex = data.findIndex((point) => point.id === targetItem.id);
    data.splice(targetIndex, 0, data.splice(draggedIndex, 1)[0]);

    MinuteService.bulk_update(
      id,
      data.map((point, idx) => ({
        ...point,
        position: idx,
        updated_at: undefined,
      }))
    ).then((res) => {
      dispatch(showToast({ message: "Order Updated!" }));
      setCuePoints(res.data);
    });
  };

  const handleRecordAll = () => {
    MinuteService.record_all(id).then((res) => {
      dispatch(showToast({ message: "All agenda items are recorded!" }));
      setAgendaItems(
        agendaItems.map((item) => ({
          ...item,
          recorded: !!res.data.find((point) => point.agenda_item === item.id),
        }))
      );
      setCuePoints(res.data);
    });
  };

  const renderCuePoints = (items) =>
    items.map((item) => (
      <Item
        key={item.id}
        item={item}
        fetch={fetchData}
        onReorder={reOrderCuePoints}
        currentPlayerSecs={currentPlayerSecs}
      >
        {!!item.children?.length && (
          <div className="border-t border-gray-500 p-5">
            {renderCuePoints(item.children)}
          </div>
        )}
      </Item>
    ));

  return (
    <>
      <div className="flex justify-between bg-black p-3 font-semibold text-gray-300">
        <span>{title}</span>
        <Link to={`/sessions/${id}`} className="underline">
          Return to session / exit minutes
        </Link>
      </div>

      {/*ControlBar*/}
      <div className="flex gap-3 bg-gray-200 py-5 px-8">
        <LiveSession session={session} />
        <LiveEvent
          session={session}
          setSession={setSession}
          setCurrentPlayerSecs={setCurrentPlayerSecs}
        />
        <LiveTime currentPlayerSecs={currentPlayerSecs} />
      </div>

      <div className="flex p-3">
        <Disclosure defaultOpen>
          {({ open }) => (
            <div
              className={clsx("border-r border-gray-700 p-3", open && "flex-1")}
              style={{ minHeight: 400 }}
            >
              <div className="flex justify-end">
                <Disclosure.Button
                  className="cursor-pointer rounded border border-black"
                  as="div"
                >
                  {open ? (
                    <MinusIcon className="h-5 w-5" />
                  ) : (
                    <PlusIcon className="h-5 w-5" />
                  )}
                </Disclosure.Button>
              </div>
              <Disclosure.Panel className="p-8">
                {/*<AgendaItemList />*/}
                <div className="flex items-center justify-between border-b border-gray-700 py-3">
                  <div className="text-xl font-medium">AGENDA ITEMS</div>
                  <div className="flex gap-2">
                    <Button
                      variant="info"
                      title="Automatically index agenda items based on their similarity to caption data."
                    >
                      Auto Index{" "}
                      <PlayCircleIcon className="-mr-0.5 ml-1.5 h-5 w-5" />
                    </Button>
                    <Button
                      onClick={handleRecordAll}
                      disabled={cuePoints.length || !agendaItems.length}
                    >
                      <VideoCameraIcon className="-ml-0.5 mr-1.5 h-5 w-5" />
                      Record All
                    </Button>
                  </div>
                </div>
                <div className="py-5">
                  {agendaItems.map((item) => (
                    <div className="mb-2" key={item.id}>
                      <Item
                        item={item}
                        fetch={fetchData}
                        currentPlayerSecs={currentPlayerSecs}
                      />
                    </div>
                  ))}
                </div>
              </Disclosure.Panel>
            </div>
          )}
        </Disclosure>
        <Disclosure defaultOpen>
          {({ open }) => (
            <div className={clsx("p-3", open && "flex-1")}>
              <div className="flex justify-end">
                <Disclosure.Button
                  className="cursor-pointer rounded border border-black"
                  as="div"
                >
                  {open ? (
                    <MinusIcon className="h-5 w-5" />
                  ) : (
                    <PlusIcon className="h-5 w-5" />
                  )}
                </Disclosure.Button>
              </div>
              <Disclosure.Panel className="p-8">
                {/*<CuePointList />*/}
                <div className="flex items-center justify-between border-b border-gray-700 py-3">
                  <div className="text-xl font-medium">
                    RECORDED AGENDA ITEMS
                  </div>
                  <Button onClick={() => setIsAddCuePoint(true)}>
                    <PlusIcon className="-ml-0.5 mr-1.5 h-4 w-4" />
                    Add Item
                  </Button>
                </div>
                {isAddCuePoint && (
                  <ItemForm
                    parent={{ session: id }}
                    fetch={fetchData}
                    onCancel={() => setIsAddCuePoint(false)}
                    currentPlayerSecs={currentPlayerSecs}
                  />
                )}
                <div className="flex flex-col gap-2 py-5">
                  {renderCuePoints(cuePoints)}
                </div>
              </Disclosure.Panel>
            </div>
          )}
        </Disclosure>
      </div>
    </>
  );
};

export default Index;
