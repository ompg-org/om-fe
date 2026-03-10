import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";

import { FormItem, PageHeader } from "@/components";

const Embed = () => {
  const {
    client: {
      domain: { domain },
    },
  } = useSelector(({ user }) => user);
  const {
    control,
    formState: { errors },
    setValue,
  } = useForm();

  useEffect(() => {
    const site_url = `https://${domain}`;
    setValue("site_url", site_url);
    setValue(
      "embed_url",
      `<iframe src="${site_url}" width="100%" height="1400px" allowfullscreen frameBorder="0" onload="window.parent.parent.scrollTo(0,0)"></iframe>`
    );
  }, [domain]);

  return (
    <>
      <PageHeader title="Site & Embed Information" />
      <FormItem
        component="input"
        name="site_url"
        type="text"
        label="Standalone Site Url"
        control={control}
        errors={errors}
        rules={{
          required: true,
        }}
      />
      <FormItem
        component="textarea"
        name="embed_url"
        label="Single embed for Channel, Live Session Buttons and Session Listing"
        control={control}
        errors={errors}
        rules={{
          required: true,
        }}
      />
    </>
  );
};

export default Embed;
