import React, { Fragment, useState } from "react";
import { Controller } from "react-hook-form";

const FormSelectField = (props) => {
  const {
    name,
    control,
    options,
    defaultValue,
    placeholder,
    rules,
    errors,
    multiple,
    setValue,
  } = props;

  return (
    <>
      <Controller
        control={control}
        name={name}
        rules={rules}
        defaultValue={defaultValue}
        render={({ field }) => (
          <select
            id={name}
            multiple={multiple}
            className="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6"
            {...field}
            onChange={(e) => {
              return multiple
                ? setValue(
                    name,
                    Array.from(
                      e.target.selectedOptions,
                      (option) => option.value
                    )
                  )
                : field.onChange(e);
            }}
          >
            <option value="">{placeholder || "-- Select --"}</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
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

export default FormSelectField;
