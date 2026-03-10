import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import { CheckIcon } from "@heroicons/react/24/solid";

import { Button, Card, FormItem, PageHeader } from "@/components";
import { SettingService } from "@/services";
import { fetchSettings } from "@/store/slices/settingSlice";
import { showToast } from "@/store/slices/toastSlice";

const Presentation = () => {
  const settings = useSelector(({ settings }) => settings);
  const dispatch = useDispatch();
  const {
    handleSubmit,
    control,
    setValue,
    setError,
    formState: { errors, dirtyFields, touchedFields },
    reset,
    watch,
  } = useForm();

  useEffect(() => {
    reset(settings);
  }, [settings]);

  const onSubmit = (data) => {
    const updatedData = Object.fromEntries(
      Object.entries(data).filter(([key]) => dirtyFields[key])
    );

    const formData = new FormData();

    for (const [key, value] of Object.entries(updatedData)) {
      if (value && value instanceof File) formData.append(key, value);
    }
    formData.append("data", JSON.stringify(updatedData));

    SettingService.update(formData)
      .then(() => {
        dispatch(showToast({ message: "Update Success!" }));
        dispatch(fetchSettings());
      })
      .catch(() => {
        dispatch(showToast({ message: "Update Failed!", type: "error" }));
      });
  };

  return (
    <>
      <PageHeader title="Presentation Settings" />
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormItem
          component="file"
          name="site_logo"
          label="Logo"
          description="Allowed extensions: png jpg"
          control={control}
          setValue={setValue}
          setError={setError}
          errors={errors}
          watch={watch}
          accept={{
            "image/png": [],
            "image/jpeg": [],
          }}
        />
        <FormItem
          component="input"
          name="site_logo_url"
          label="Logo Url"
          description="Add a link to the logo above. Some organizations use this to link back to their main site."
          control={control}
          errors={errors}
        />
        <FormItem
          component="file"
          name="site_background"
          label="Background Image"
          description="Add a background image to your standlone site. The image will be scaled to fit the screen. Suggested size is at least 1200px by 800px. Background images do not show up on embedded components."
          control={control}
          setValue={setValue}
          setError={setError}
          errors={errors}
          watch={watch}
          accept={{
            "image/png": [],
            "image/jpeg": [],
          }}
        />
        <Card heading="Font Styles">
          <FormItem
            component="input"
            name="site_font"
            label="Font Family"
            description={
              <>
                You can override the default font used on your public site /
                embeds here. If you are using a third party font service like
                Google Fonts or TypeKit don't forget to add the necessary font
                embed below.
                <p>
                  Example: <b>font-family: 'Open Sans', sans-serif;</b>
                </p>
              </>
            }
            control={control}
            errors={errors}
          />
          <FormItem
            component="input"
            name="site_link_color"
            label="Link color"
            description={
              <>
                Enter a hex code here to override the default link color.
                <p>
                  Example: <b>#337ab7</b>
                </p>
              </>
            }
            control={control}
            errors={errors}
          />
          <FormItem
            component="input"
            name="site_header_color"
            label="Header color"
            description={
              <>
                Enter a hex code here to override the default (black) header
                color.{" "}
                <p>
                  Example: <b>#5f5f5f</b>
                </p>
              </>
            }
            control={control}
            errors={errors}
          />
          <FormItem
            component="select"
            name="site_header_style"
            options={[
              {
                label: "Uppercase",
                value: "uppercase",
              },
              {
                label: "Capitalize",
                value: "capitalize",
              },
            ]}
            label="Header style"
            description="By default headers are uppercase (all letters transformed to uppercase). You can switch to just the first letter capitalized by choosing Capitalize."
            control={control}
            errors={errors}
          />
          <FormItem
            component="input"
            name="site_header_font"
            label="Header Font Faimily"
            description={
              <>
                You can override the default header font used on your public
                site / embeds here. If you are using a third party font service
                like Google Fonts or TypeKit don't forget to add the necessary
                font embed below.
                <p>
                  Example: <b>font-family: 'Open Sans', sans-serif;</b>
                </p>
              </>
            }
            control={control}
            errors={errors}
          />
          <FormItem
            component="textarea"
            name="site_font_embed"
            label="Font Embed"
            control={control}
            errors={errors}
            description={
              <>
                <p>
                  You can use third party font providers such as Google or
                  TypeKit by including their embed information here. Note that
                  some providers like Typekit also require you to create a kit
                  and register your public site domain.
                </p>
                <p>
                  Google Example:{" "}
                  <b>
                    {
                      '<link href="https://fonts.googleapis.com/css?family=Open+Sans" rel="stylesheet">'
                    }
                  </b>
                </p>

                <p>
                  Typekit Example:{" "}
                  <b>
                    {
                      '<script src="https://use.typekit.net/sdkfjs.js"></script><script>try{Typekit.load({ async: true });}catch(e){}</script>'
                    }
                  </b>
                </p>
              </>
            }
          />
        </Card>
        <Card heading="Session Images">
          <FormItem
            component="file"
            name="live_image"
            label="Live"
            description="Image to show alongside the player during a live session. Only applicable to videos without stamped agenda items."
            control={control}
            setValue={setValue}
            setError={setError}
            errors={errors}
            watch={watch}
            accept={{
              "image/png": [],
              "image/jpeg": [],
            }}
          />
          <FormItem
            component="file"
            name="ondemand_image"
            label="On Demand"
            description="Image to show alongside the player in the on demand library. Only applicable to videos without stamped agenda items."
            control={control}
            setValue={setValue}
            setError={setError}
            errors={errors}
            watch={watch}
            accept={{
              "image/png": [],
              "image/jpeg": [],
            }}
          />
        </Card>
        <Card heading="CTA Search">
          <FormItem
            component="input"
            name="cta_search_text"
            label="CTA Text"
            control={control}
            errors={errors}
          />
          <FormItem
            component="input"
            name="cta_search_link"
            label="CTA Link"
            control={control}
            errors={errors}
          />
        </Card>
        <FormItem
          component="checkbox"
          placeholder="Hide inactive buttons from the live page?"
          description="Checking this box will remove inactive buttons from the live sessions box above the session listing. This may be useful if you have a significant number of categories."
          name="hide_inactive_buttons"
          control={control}
          errors={errors}
        />
        <FormItem
          component="textarea"
          name="status_embed"
          label="Embedded Media"
          control={control}
          errors={errors}
          description="The embedded media will show alongside buttons to your live sessions. This is commonly used to add embed code for an always on live stream channel."
        />
        <FormItem
          component="textarea"
          name="status_desc"
          label="Description"
          control={control}
          errors={errors}
          description="This text is shown below the live session status buttons and above the archive listing. Commonly used to reinforce to users that the buttons will clickable when sessions are live."
        />
        <FormItem
          component="input"
          name="listing_label"
          label="Label to include above video listing on subsite"
          control={control}
          errors={errors}
          description="Label shown above the listing of sessions."
        />
        <FormItem
          component="select"
          name="listing_grouping"
          options={[
            {
              label: "By category",
              value: "category",
            },
            {
              label: "By year",
              value: "year",
            },
          ]}
          label="Category"
          control={control}
          errors={errors}
          description="Choose how you would like to organize sessions in the main listing. By category creates tabs for each category you have defined. Year creates tabs for each year of content that you have available. This setting can be overridden when you embed the component by adding display_mode=year/category."
        />
        <FormItem
          component="checkbox"
          placeholder="Allow users to switch between session grouping methods?"
          description="Checking this box will alter the session interface to allow users to switch between listing formats."
          name="listing_switch"
          control={control}
          errors={errors}
        />
        <FormItem
          component="checkbox"
          placeholder="Display descriptions below session titles on the listing page?"
          description="Checking this box will change the public session listing interface to show expandable descriptions below session titles."
          name="listing_desc"
          control={control}
          errors={errors}
        />
        <FormItem
          component="checkbox"
          placeholder="Use a drop down instead of tabs for listing categories?"
          description="Check this box to add a category drop down selector above the session listing tabs. This reduces category tab clutter and allows users to browse by year inside of each category."
          name="listing_drop"
          control={control}
          errors={errors}
        />
        <FormItem
          component="textarea"
          name="header"
          label="Header"
          control={control}
          errors={errors}
          description="This text is shown below the live session status buttons and above the archive listing. Commonly used to reinforce to users that the buttons will clickable when sessions are live."
        />
        <FormItem
          component="file"
          name="css_file"
          label="Custom CSS File"
          description="Further style your OMP with a custom CSS file. Please note that if you add a custom CSS file all of the custom font and background styles above will be ignored."
          control={control}
          setValue={setValue}
          setError={setError}
          errors={errors}
          watch={watch}
          accept={{
            "text/css": [],
          }}
        />
        <FormItem
          component="checkbox"
          placeholder="When embedded, open links in a new tab/window?"
          description="By default when you embed the OMP on your own site links will also open in the same iframe. If you would prefer links open in a separate tab or window check this box."
          name="embedded_links"
          control={control}
          errors={errors}
        />
        <FormItem
          component="checkbox"
          placeholder="Enable Spanish"
          description="Checking this box will show language switcher."
          name="enable_spanish"
          control={control}
          errors={errors}
        />
        <Button variant="success" type="submit">
          <CheckIcon
            className="-ml-0.5 mr-1.5 h-5 w-5 text-white"
            aria-hidden="true"
          />{" "}
          Save
        </Button>
      </form>
    </>
  );
};

export default Presentation;
