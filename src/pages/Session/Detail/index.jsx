import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { PageHeader, Tabs } from "@/components";
import { SessionService } from "@/services";

import AgendaItems from "./AgendaItems.jsx";
import Captions from "./Captions.jsx";
import Edit from "./Edit.jsx";
import Minutes from "./Minutes.jsx";
import View from "./View.jsx";

const Index = () => {
  const { id } = useParams();
  const [session, setSession] = useState(null);

  useEffect(() => {
    SessionService.get(id).then((res) => {
      setSession(res.data);
    });
  }, []);

  if (!session) return;

  const tabs = [
    { header: "View", content: <View session={session} /> },
    {
      header: "Edit",
      content: <Edit session={session} setSession={setSession} />,
    },
    {
      header: "Indexing",
      url: `/sessions/${id}/indexing`,
      content: "",
    },
    { header: "Agenda Items", content: <AgendaItems session={session} /> },
    { header: "Captions", content: <Captions /> },
    {
      header: "Minutes",
      content: <Minutes session={session} setSession={setSession} />,
    },
  ];

  const { title } = session;
  return (
    <>
      <PageHeader title={title} />
      <Tabs items={tabs} />
    </>
  );
};

export default Index;
