import React, { useCallback, useContext, useState } from "react";

import { ConfirmModal } from "@/components";

const ConfirmContext = React.createContext();

const ConfirmProvider = ({ children }) => {
  const [options, setOptions] = useState({});
  const [resolveReject, setResolveReject] = useState([]);
  const [resolve, reject] = resolveReject;

  const confirm = useCallback((options = {}) => {
    return new Promise((resolve, reject) => {
      setOptions(options);
      setResolveReject([resolve, reject]);
    });
  }, []);

  const onClose = useCallback(() => {
    setResolveReject([]);
  }, []);

  const onReject = useCallback(() => {
    if (reject) {
      reject();
      onClose();
    }
  }, [reject, onClose]);

  const onConfirm = useCallback(() => {
    if (resolve) {
      resolve();
      onClose();
    }
  }, [resolve, onClose]);

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      <ConfirmModal
        show={resolveReject.length === 2}
        onClose={onClose}
        onReject={onReject}
        onConfirm={onConfirm}
        {...options}
      />
    </ConfirmContext.Provider>
  );
};

const useConfirm = () => {
  return useContext(ConfirmContext);
};

export { ConfirmProvider, useConfirm };
