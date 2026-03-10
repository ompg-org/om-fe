import React, { useState } from "react";

import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid";

import FormInputField from "@/components/FormFields/FormInputField.jsx";

const FormPasswordInputField = (props) => {
  const [showPassword, setShowPassword] = useState(false);

  const Icon = (attrs) =>
    showPassword ? <EyeSlashIcon {...attrs} /> : <EyeIcon {...attrs} />;
  return (
    <FormInputField
      type={showPassword ? "text" : "password"}
      inlineSuffix={
        <Icon
          className="h-6 w-6 text-gray-400"
          onClick={() => setShowPassword(!showPassword)}
        />
      }
      {...props}
    />
  );
};

export default FormPasswordInputField;
