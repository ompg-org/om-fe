import React from "react";

import SessionForm from "@/pages/Session/components/SessionForm.jsx";

const Edit = ({ session, setSession }) => {
  return (
    <>
      <SessionForm session={session} setSession={setSession} />
    </>
  );
};

export default Edit;
