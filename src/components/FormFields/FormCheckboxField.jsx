import React from "react";
import { Controller } from "react-hook-form";

const FormCheckboxField = (props) => {
  const { name, control, rules, placeholder, errors, defaultValue } = props;

  return (
    <>
      <Controller
        control={control}
        name={name}
        rules={rules}
        defaultValue={defaultValue}
        render={({ field }) => (
          <div className="flex items-center">
            <input
              id={name}
              type="checkbox"
              className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"
              checked={!!field.value}
              {...field}
            />
            <label htmlFor={name} className="ml-2 block text-sm text-gray-900">
              {placeholder}
            </label>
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

export default FormCheckboxField;
