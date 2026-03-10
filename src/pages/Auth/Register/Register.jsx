import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { FormItem } from "@/components";
import { AuthService } from "@/services";
import { showToast } from "@/store/slices/toastSlice.js";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useSelector(({ auth }) => auth);

  useEffect(() => {
    if (token) {
      navigate("/sessions");
    }
  }, [token]);

  const {
    handleSubmit,
    control,
    formState: { errors },
    watch,
    setError,
  } = useForm();

  const onSubmit = (data) => {
    AuthService.register(data)
      .then(() => {
        dispatch(showToast({ message: "Successfully Signed Up!" }));
        navigate("/login");
      })
      .catch(({ response: err }) => {
        if (err?.data?.password1) {
          setError("password1", { message: err?.data?.password1.join("\n") });
        }
        if (err?.data?.email) {
          setError("email", { message: err?.data?.email.join("\n") });
        }
      });
  };

  return (
    <>
      <div className="flex min-h-full flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            Signup for Free
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <a
              href="/login"
              className="font-medium text-indigo-600 hover:text-indigo-500"
            >
              login now
            </a>
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
              <div className="grid grid-cols-2 gap-2">
                <FormItem
                  component="input"
                  name="first_name"
                  type="text"
                  label="First Name *"
                  control={control}
                  errors={errors}
                  rules={{
                    required: "First name is required",
                  }}
                />
                <FormItem
                  component="input"
                  name="last_name"
                  type="text"
                  label="Last Name *"
                  control={control}
                  errors={errors}
                  rules={{
                    required: "Last name is required",
                  }}
                />
                <FormItem
                  component="input"
                  name="email"
                  type="email"
                  label="Email Address *"
                  control={control}
                  errors={errors}
                  classes={{ root: "col-span-2" }}
                  rules={{
                    required: "Email address is required",
                  }}
                />
                <FormItem
                  component="password-input"
                  name="password1"
                  label="Password *"
                  control={control}
                  errors={errors}
                  rules={{
                    required: "Password is required",
                  }}
                />
                <FormItem
                  component="password-input"
                  name="password2"
                  label="Confirm Password *"
                  control={control}
                  errors={errors}
                  rules={{
                    validate: (val) => {
                      if (watch("password1") !== val) {
                        return "Passwords should match";
                      }
                    },
                  }}
                />
              </div>
              <div>
                <button
                  type="submit"
                  className="flex w-full justify-center rounded-md bg-indigo-600 py-2 px-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  Get Started
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
