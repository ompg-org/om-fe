import React, { Fragment, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Transition } from "@headlessui/react";
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XCircleIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";

import { hideToast } from "@/store/slices/toastSlice";

const Toast = ({ isAutoClose = true, duration = 5000 }) => {
  const dispatch = useDispatch();
  const {
    isOpen,
    message,
    description,
    type = "success",
  } = useSelector((state) => state.toast);

  useEffect(() => {
    if (isAutoClose && isOpen)
      setTimeout(() => {
        onClose();
      }, duration);
  }, [isAutoClose, duration, isOpen]);

  const onClose = () => {
    dispatch(hideToast());
  };

  const getIcon = () => {
    let icon = "";
    switch (type) {
      case "success":
        icon = (
          <CheckCircleIcon
            className="h-6 w-6 text-green-500"
            aria-hidden="true"
          />
        );
        break;
      case "info":
        icon = (
          <InformationCircleIcon
            className="h-6 w-6 text-blue-500"
            aria-hidden="true"
          />
        );
        break;
      case "warning":
        icon = (
          <ExclamationTriangleIcon
            className="h-6 w-6 text-yellow-500"
            aria-hidden="true"
          />
        );
        break;
      case "error":
        icon = (
          <XCircleIcon className="h-6 w-6 text-red-500" aria-hidden="true" />
        );
        break;
    }
    return icon;
  };

  return (
    <div
      aria-live="assertive"
      className="pointer-events-none fixed inset-0 z-50 flex items-end px-4 py-6 sm:items-start sm:p-6"
      data-testid="toast"
    >
      <div className="flex w-full flex-col items-center space-y-4 sm:items-end">
        <Transition
          show={isOpen}
          as={Fragment}
          enter="transform ease-out duration-300 transition"
          enterFrom="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
          enterTo="translate-y-0 opacity-100 sm:translate-x-0"
          leave="transition ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="pointer-events-auto w-full max-w-sm overflow-hidden rounded-lg bg-white shadow-lg ring-1 ring-black ring-opacity-5">
            <div className="p-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">{getIcon()}</div>
                <div className="ml-3 w-0 flex-1 pt-0.5">
                  <p className="text-sm font-medium text-gray-900">{message}</p>
                  {description && (
                    <p className="mt-1 text-sm text-gray-500">{description}</p>
                  )}
                </div>
                <div className="ml-4 flex flex-shrink-0">
                  <button
                    type="button"
                    className="inline-flex rounded-md bg-transparent text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    onClick={() => onClose()}
                  >
                    <span className="sr-only">Close</span>
                    <XMarkIcon className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  );
};

export default Toast;
