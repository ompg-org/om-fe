import React from "react";

import { PageHeader } from "@/components";
import SessionForm from "@/pages/Session/components/SessionForm.jsx";

const Create = () => {
  return (
    <>
      <PageHeader title="Create Session" />
      <SessionForm />
    </>
  );
};

export default Create;
