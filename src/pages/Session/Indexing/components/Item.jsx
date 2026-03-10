import React, { useLayoutEffect, useState } from "react";
import { useDrag, useDrop } from "react-dnd";

import {
  ChevronDownIcon,
  ChevronUpIcon,
  EllipsisVerticalIcon,
} from "@heroicons/react/24/solid";
import clsx from "clsx";

import ItemAction from "@/pages/Session/Indexing/components/ItemAction.jsx";
import ItemForm from "@/pages/Session/Indexing/components/ItemForm.jsx";

const Item = ({ item, onReorder, fetch, currentPlayerSecs, children }) => {
  const [isEdit, setIsEdit] = useState(false);
  const [isAdd, setIsAdd] = useState(false);
  const [showChildren, setShowChildren] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);
  const isAgendaItem = "agenda" in item;

  useLayoutEffect(() => {
    if (item.content.length > 150) {
      setIsTruncated(true);
    }
  }, [item.content]);

  const [{ handlerId }, dropRef] = useDrop({
    accept: "item",
    drop: (draggedItem) => onReorder(draggedItem, item),
    collect: (monitor) => ({
      handlerId: monitor.getHandlerId(),
    }),
  });

  const [{ isDragging }, dragRef, previewRef] = useDrag({
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    item: () => item,
    type: "item",
  });

  return (
    <div
      className={clsx(
        "relative border border-gray-500 bg-blue-50",
        isDragging && "opacity-50"
      )}
      data-handler-id={handlerId}
      ref={previewRef}
    >
      <div
        className={clsx(
          "relative flex justify-between py-4 px-2",
          !isAgendaItem && children && "pl-10",
          !isAgendaItem && !children && "pl-5"
        )}
        style={{ minHeight: 120 }}
        ref={dropRef}
      >
        {(isEdit || isAdd) && (
          <div className="absolute inset-0 z-10 flex bg-black opacity-30" />
        )}
        {!isAgendaItem && (
          <div ref={dragRef} className="absolute left-0 hover:cursor-pointer">
            <EllipsisVerticalIcon className="h-5" />
          </div>
        )}
        {children && (
          <div
            className="absolute left-5 hover:cursor-pointer"
            onClick={() => setShowChildren(!showChildren)}
          >
            {showChildren ? (
              <ChevronUpIcon className="h-5" />
            ) : (
              <ChevronDownIcon className="h-5" />
            )}
          </div>
        )}
        <div>
          {isTruncated ? item.content.slice(0, 150) + "..." : item.content}
          {item.content.length > 150 && (
            <span
              className="ml-2 cursor-pointer text-red-500 underline"
              onClick={() => setIsTruncated(!isTruncated)}
            >
              {isTruncated ? "more" : "less"}
            </span>
          )}
        </div>

        <ItemAction
          item={item}
          fetch={fetch}
          onEdit={() => setIsEdit(true)}
          onAdd={() => setIsAdd(true)}
          currentPlayerSecs={currentPlayerSecs}
        />
      </div>
      {isEdit && (
        <ItemForm
          item={item}
          fetch={fetch}
          onCancel={() => setIsEdit(false)}
          currentPlayerSecs={currentPlayerSecs}
        />
      )}
      {isAdd && (
        <ItemForm
          parent={item}
          fetch={fetch}
          onCancel={() => setIsAdd(false)}
          currentPlayerSecs={currentPlayerSecs}
        />
      )}
      {showChildren && children}
    </div>
  );
};

export default Item;
