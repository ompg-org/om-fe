import React, { useCallback, useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Controller } from "react-hook-form";

import { DocumentIcon, XCircleIcon } from "@heroicons/react/24/solid";

import { extractFileName } from "@/utils/file";

const FormFileField = (props) => {
  const {
    accept,
    control,
    disabled,
    errors,
    name,
    rules,
    setValue,
    setError,
    watch,
  } = props;
  const [filename, setFilename] = useState("");
  const [fileUrl, setFileUrl] = useState("");

  const value = watch(name);
  useEffect(() => {
    if (!value) {
      setFilename("");
      setFileUrl("");
    } else if (value instanceof File) {
      setFilename(value.name);
      setFileUrl(URL.createObjectURL(value));
    } else {
      setFilename(extractFileName(value));
      setFileUrl(value);
    }
  }, [value]);

  const onDrop = useCallback(
    (acceptedFiles, fileRejections) => {
      if (acceptedFiles.length) {
        setValue(name, acceptedFiles[0], { shouldDirty: true });
        setError(name, null);
      }
      if (fileRejections.length > 0) {
        setError(name, fileRejections[0].errors[0]);
        setValue(name, null);
      }
    },
    [setValue, name, setError]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    noClick: disabled,
    multiple: false,
    accept,
  });

  const rejectFile = (e) => {
    e.stopPropagation();
    setValue(name, null, { shouldDirty: true });
  };

  const downloadFile = () => {
    const a = document.createElement("a");
    a.href = fileUrl;
    a.click();
  };

  return (
    <div className="w-100">
      <Controller
        control={control}
        defaultValue=""
        name={name}
        render={() =>
          filename ? (
            <div className="flex items-center gap-2">
              <a
                onClick={downloadFile}
                className="flex cursor-pointer items-center gap-1 hover:text-blue-500 hover:underline"
              >
                <DocumentIcon
                  className="text-gray- h-5 w-5 text-gray-600"
                  onClick={rejectFile}
                />
                {filename}
              </a>
              <XCircleIcon
                className="h-5 w-5 cursor-pointer text-red-500"
                onClick={rejectFile}
              />
            </div>
          ) : (
            <div
              {...getRootProps({
                className:
                  "flex cursor-pointer justify-center rounded border-2 border-dashed p-5 hover:border-blue-400",
              })}
            >
              <input {...getInputProps()} />
              <p>Drag and drop file here, or click to select file</p>
            </div>
          )
        }
        rules={rules}
      />
      {errors && errors[name] && (
        <p className="mt-2 text-xs text-red-500" id={`${name}-error`}>
          {errors[name].message}
        </p>
      )}
    </div>
  );
};

export default FormFileField;
