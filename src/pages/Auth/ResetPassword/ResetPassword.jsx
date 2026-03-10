import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import { FormItem } from "@/components/index.js";
import { AuthService } from "@/services/index.js";
import { showToast } from "@/store/slices/toastSlice.js";

const ResetPassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token: authToken } = useSelector(({ auth }) => auth);
  const { uid, token } = useParams();

  useEffect(() => {
    if (authToken) {
      navigate("/sessions");
    }
  }, [authToken]);

  const {
    handleSubmit,
    control,
    formState: { errors },
    watch,
    setError,
  } = useForm();

  const onSubmit = (data) => {
    AuthService.resetPasswordConfirm({
      uid,
      token,
      ...data,
    })
      .then(() => {
        dispatch(showToast({ message: "Updated Successfully!" }));
        navigate("/login");
      })
      .catch(({ response: err }) => {
        if (err.data.new_password1) {
          setError("new_password1", {
            message: err.data.new_password1.join("\n"),
          });
        } else if (err.data.new_password2) {
          setError("new_password2", {
            message: err.data.new_password2.join("\n"),
          });
        }
      });
  };

  return (
    <>
      <div className="flex min-h-full flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            Reset your password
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
              <FormItem
                component="password-input"
                name="new_password1"
                label="New Password *"
                control={control}
                errors={errors}
                rules={{
                  required: "Password is required",
                }}
              />
              <FormItem
                component="password-input"
                name="new_password2"
                label="Confirm Password *"
                control={control}
                errors={errors}
                rules={{
                  validate: (val) => {
                    if (watch("new_password1") !== val) {
                      return "Passwords should match";
                    }
                  },
                }}
              />
              <div>
                <button
                  type="submit"
                  className="flex w-full justify-center rounded-md bg-indigo-600 py-2 px-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResetPassword;
