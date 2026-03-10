import React from "react";

const YoutubeSetup = () => {
  return (
    <>
      <div className="flex min-h-full flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="mt-8 sm:mx-auto sm:w-full">
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <h1 className="text-lg font-semibold leading-7 text-gray-900">
              Connect your Youtube Account
            </h1>
            <p className="mt-1 text-sm leading-6 text-gray-600">
              To get you started with livestreaming we need to connect to your
              Youtube account:
            </p>
            <a
              className="my-4 flex w-full justify-center rounded-md bg-indigo-600 py-2 px-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              href="/accounts/youtube/login?process=connect"
            >
              Connect
            </a>
            <p className="mt-1 text-sm leading-6 text-gray-600">
              Not ready to connect your account?{" "}
              <a href="/sessions" className="underline">
                Skip this step and connect later.
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default YoutubeSetup;
