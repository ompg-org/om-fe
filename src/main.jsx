import React from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";

import { Worker } from "@react-pdf-viewer/core";
import { PersistGate } from "redux-persist/integration/react";

import { Toast } from "@/components";

import { ConfirmProvider } from "./contexts";
import "./index.css";
import router from "./router";
import { persistor, store } from "./store";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ConfirmProvider>
          <Toast />
          <DndProvider backend={HTML5Backend}>
            <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
              <RouterProvider router={router} />
            </Worker>
          </DndProvider>
        </ConfirmProvider>
      </PersistGate>
    </Provider>
  </React.StrictMode>
);
