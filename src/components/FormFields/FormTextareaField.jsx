import React from "react";
import { Controller } from "react-hook-form";

const FormTextareaField = (props) => {
  const { name, control, defaultValue, rules, errors, ...rest } = props;

  return (
    <>
      <Controller
        control={control}
        defaultValue={defaultValue}
        name={name}
        rules={rules}
        render={({ field }) => (
          <textarea
            id={name}
            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            {...field}
          />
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

export default FormTextareaField;
