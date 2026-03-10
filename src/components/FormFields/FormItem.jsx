import React from "react";

import clsx from "clsx";

import FormCheckboxField from "./FormCheckboxField.jsx";
import FormField, { registerComponent } from "./FormField.jsx";
import FormFileField from "./FormFileField.jsx";
import FormInputField from "./FormInputField.jsx";
import FormPasswordInputField from "./FormPasswordInputField.jsx";
import FormRichInputField from "./FormRichInputField.jsx";
import FormSelectField from "./FormSelectField.jsx";
import FormTextareaField from "./FormTextareaField.jsx";

registerComponent("input", FormInputField);
registerComponent("checkbox", FormCheckboxField);
registerComponent("select", FormSelectField);
registerComponent("textarea", FormTextareaField);
registerComponent("file", FormFileField);
registerComponent("rich-input", FormRichInputField);
registerComponent("password-input", FormPasswordInputField);

const FormItem = (props) => {
  const { label, description, name } = props;

  return (
    <div
      className={clsx(!props?.classes?.root && "mb-4", props?.classes?.root)}
    >
      {!!label && (
        <label
          htmlFor={name}
          className="mb-1 block text-sm font-medium leading-6 text-gray-900"
        >
          {label}
        </label>
      )}
      <FormField {...props} />
      {!!description && (
        <span className="mt-1 text-xs leading-5 text-gray-600">
          {description}
        </span>
      )}
    </div>
  );
};

export default FormItem;
