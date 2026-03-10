import React from "react";
import { Controller } from "react-hook-form";

import clsx from "clsx";

const FormInputField = (props) => {
  const {
    name,
    control,
    type,
    defaultValue,
    rules,
    errors,
    suffix,
    inlineSuffix,
  } = props;

  return (
    <>
      <Controller
        control={control}
        defaultValue={defaultValue}
        name={name}
        rules={rules}
        render={({ field }) => (
          <div
            className={clsx(
              suffix && "flex rounded-md shadow-sm",
              inlineSuffix && "relative"
            )}
          >
            <input
              id={name}
              type={type || "text"}
              className={clsx(
                "block w-full rounded-md border border-gray-300 py-1.5 text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-indigo-600 sm:text-sm sm:leading-6",
                { "rounded-r-none": suffix }
              )}
              {...field}
              value={field.value ?? ""}
            />
            {suffix && (
              <span className="inline-flex items-center whitespace-nowrap rounded-r-md border border-l-0 border-gray-300 px-3 text-gray-500 sm:text-sm">
                {suffix}
              </span>
            )}
            {inlineSuffix && (
              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                {inlineSuffix}
              </div>
            )}
          </div>
        )}
      />
      {errors && errors[name] && (
        <p className="mt-2 text-xs text-red-500" id={`${name}-error`}>
          {errors[name].message}
        </p>
      )}
    </>
  );
};

export default FormInputField;
