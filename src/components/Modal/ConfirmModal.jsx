import React from "react";

import { Dialog } from "@headlessui/react";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";

import { Button } from "@/components/index.js";

import Modal from "./Modal.jsx";

const ConfirmModal = ({
  show,
  onClose,
  onConfirm,
  onReject,
  title = "Are you sure?",
  content,
  confirmText = "Yes",
  rejectText = "No",
}) => {
  return (
    <Modal show={show} onClose={onClose}>
      <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
        <div className="sm:flex sm:items-center">
          <div className="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
            <ExclamationTriangleIcon
              className="h-6 w-6 text-red-600"
              aria-hidden="true"
            />
          </div>
          <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
            <Dialog.Title
              as="h3"
              className="text-base font-semibold leading-6 text-gray-900"
            >
              {title}
            </Dialog.Title>
            <div className="mt-2">
              <p className="text-sm text-gray-500">{content}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
        <Button
          variant="danger"
          className="w-full justify-center font-semibold sm:ml-3 sm:w-auto"
          onClick={onConfirm}
        >
          {confirmText}
        </Button>
        <Button
          className="mt-2 w-full justify-center font-semibold sm:mt-0 sm:w-auto"
          onClick={onReject}
        >
          {rejectText}
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmModal;
