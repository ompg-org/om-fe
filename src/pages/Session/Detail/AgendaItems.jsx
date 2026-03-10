import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import { PencilSquareIcon } from "@heroicons/react/24/solid";
import clsx from "clsx";

import { Button } from "@/components";
import { AgendaItemService } from "@/services";
import { showToast } from "@/store/slices/toastSlice";

const AgendaItems = ({ session }) => {
  const dispatch = useDispatch();
  const [items, setItems] = useState([]);

  useEffect(() => {
    AgendaItemService.list(session.id).then((res) => {
      setItems(res.data);
    });
  }, []);

  const rebuildItems = () => {
    AgendaItemService.rebuild(session.id).then((res) => {
      dispatch(showToast({ message: "Rebuild Success!" }));
      setItems(res.data);
    });
  };

  return (
    <>
      {session.documents.length ? (
        <div>
          <Button onClick={rebuildItems} className="mb-4">
            <PencilSquareIcon className="-ml-0.5 mr-1.5 h-5 w-5" /> Rebuild
            Agenda Items
          </Button>
          <div className="text-sm">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className={clsx(
                  "border-t p-2 hover:bg-gray-100",
                  idx % 2 === 0 && "bg-gray-100"
                )}
                dangerouslySetInnerHTML={{ __html: item.content }}
              ></div>
            ))}
          </div>
        </div>
      ) : (
        <span className="mt-1 text-sm leading-5">
          No agenda document found.
          <a
            className="pl-1 text-blue-800 hover:text-blue-900 hover:underline"
            href={`/sessions/${session.id}?tabIndex=2`}
          >
            Please edit the session and attach or link an agenda document.
          </a>
        </span>
      )}
    </>
  );
};

export default AgendaItems;
