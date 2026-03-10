import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import { PageHeader } from "@/components";
import { AgendaProviders } from "@/config/constants";
import ReviewMeeting from "@/pages/Session/Import/ReviewMeeting.jsx";
import SelectMeeting from "@/pages/Session/Import/SelectMeeting.jsx";

const Import = () => {
  const { provider: providerValue } = useParams();
  const [meeting, setMeeting] = useState();
  const [category, setCategory] = useState();
  const settings = useSelector(({ settings }) => settings);

  const provider = AgendaProviders.find((p) => p.value === providerValue);
  const accountId = settings[`${provider.value}_${provider.type || "id"}`];

  const selectImportData = ({ category, meeting }) => {
    setMeeting(meeting);
    setCategory(category);
  };

  return (
    <>
      <PageHeader title={`Import Session from ${provider?.label}`} />
      {meeting ? (
        <ReviewMeeting
          provider={provider}
          accountId={accountId}
          meeting={meeting}
          category={category}
        />
      ) : (
        <SelectMeeting
          provider={provider}
          accountId={accountId}
          onSelect={selectImportData}
        />
      )}
    </>
  );
};

export default Import;
