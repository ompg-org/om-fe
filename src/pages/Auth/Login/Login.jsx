import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";

import { FormItem } from "@/components";
import { login } from "@/store/slices/authSlice";
import { showToast } from "@/store/slices/toastSlice.js";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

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
  } = useForm();

  const onSubmit = (data) => {
    dispatch(login(data))
      .unwrap()
      .then(() => {
        dispatch(showToast({ message: "You've successfully logged in." }));
      })
      .catch((err) => {
        const { non_field_errors: errMsg = ["Failed to login"] } = err;
        dispatch(showToast({ message: errMsg[0], type: "error" }));
      });
  };

  return (
    <>
      <div className="flex min-h-full flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            Sign in to your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Or{" "}
            <a
              href="/"
              className="font-medium text-indigo-600 hover:text-indigo-500"
            >
              signup for free
            </a>
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
              <FormItem
                component="input"
                name="username"
                label="E-mail or username *"
                type="text"
                control={control}
                rules={{
                  required: true,
                }}
                errors={errors}
              />
              <FormItem
                component="password-input"
                name="password"
                label="Password *"
                control={control}
                rules={{
                  required: true,
                }}
                errors={errors}
              />
              <div className="flex items-center justify-between">
                <FormItem
                  component="checkbox"
                  placeholder="Remember me"
                  name="remember_me"
                  control={control}
                />

                <div className="mb-4 text-sm">
                  <NavLink
                    to="/reset-password"
                    className="font-medium text-indigo-600 hover:text-indigo-500"
                  >
                    Forgot your password?
                  </NavLink>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="flex w-full justify-center rounded-md bg-indigo-600 py-2 px-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  Log in
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
