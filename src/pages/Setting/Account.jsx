import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import { CheckIcon } from "@heroicons/react/24/solid";

import { Button, FormItem, PageHeader } from "@/components";
import { UserService } from "@/services";
import { showToast } from "@/store/slices/toastSlice";
import { me } from "@/store/slices/userSlice";

const Account = () => {
  const user = useSelector(({ user }) => user);
  const dispatch = useDispatch();

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
    setError,
    watch,
  } = useForm();

  useEffect(() => {
    const { email } = user;
    reset({
      email,
    });
  }, [user]);

  const onSubmit = (data) => {
    UserService.updateAccount(data)
      .then(() => {
        dispatch(showToast({ message: "Update Success!" }));
        dispatch(me());
      })
      .catch((err) => {
        if (err.data.current_password) {
          setError("current_password", {
            type: "custom",
            message: err.data.current_password[0],
          });
        }
      });
  };

  return (
    <>
      <PageHeader title="Account Settings" />
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormItem
          component="password-input"
          name="current_password"
          label="Current Password"
          defalutValue={""}
          description={
            <>
              <span>
                Enter your current password to change the E-mail address or
                Password.{" "}
              </span>
              <a href="#">Request new password</a>
            </>
          }
          control={control}
          errors={errors}
          rules={{
            required: "Current Password is required",
          }}
        />
        <FormItem
          component="input"
          name="email"
          type="email"
          label="E-mail address *"
          description="A valid e-mail address. All e-mails from the system will be sent to this address. The e-mail address is not made public and will only be used if you wish to receive a new password or wish to receive certain news or notifications by e-mail."
          control={control}
          errors={errors}
          rules={{
            required: true,
          }}
        />
        <FormItem
          component="password-input"
          name="new_password1"
          label="Password"
          control={control}
          errors={errors}
        />
        <FormItem
          component="password-input"
          name="new_password2"
          label="Confirm password"
          control={control}
          errors={errors}
          rules={{
            validate: (val) => {
              if (watch("new_password1") != val) {
                return "Passwords should match";
              }
            },
          }}
        />
        <p className="mt-1 mb-3 text-xs leading-5 text-gray-600">
          To change the current user password, enter the new password in both
          fields.
        </p>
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

export default Account;
