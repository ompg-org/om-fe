import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useSearchParams } from "react-router-dom";

import { Dialog } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

import logo from "@/assets/ompg-squares-tiny.png";
import { AuthService } from "@/services";
import { logout, setToken } from "@/store/slices/authSlice";
import { showToast } from "@/store/slices/toastSlice";

const Layout = () => {
  const {
    auth: { token },
  } = useSelector(({ auth }) => ({
    auth,
  }));
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const success = searchParams.get("success");
    if (success) {
      dispatch(showToast({ message: success }));
    }
    const fail = searchParams.get("fail");
    if (fail) {
      dispatch(showToast({ message: fail, type: "error" }));
    }
    const token = searchParams.get("token");
    if (token) {
      dispatch(setToken(token));
    }
  }, [searchParams]);
  const navigation = [{ name: "How To", href: "/how" }];

  const handleLogout = () => {
    AuthService.logout().then(() => {
      dispatch(logout());
    });
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="bg-white">
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
          aria-label="Global"
        >
          <div className="flex items-center gap-x-12">
            <a href="/" className="-m-1.5 p-1.5">
              <span className="sr-only">OpenMedia</span>
              <img className="h-8 w-auto" src={logo} alt="" />
            </a>
            <div className="hidden lg:flex lg:gap-x-12">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm font-semibold leading-6 text-gray-900"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="hidden lg:flex">
            {token ? (
              <a
                onClick={() => handleLogout()}
                className="cursor-pointer text-sm font-semibold leading-6 text-gray-900"
              >
                Log out
              </a>
            ) : (
              <a
                href="/login"
                className="text-sm font-semibold leading-6 text-gray-900"
              >
                Log in
              </a>
            )}
          </div>
        </nav>
        <Dialog
          as="div"
          className="lg:hidden"
          open={mobileMenuOpen}
          onClose={setMobileMenuOpen}
        >
          <div className="fixed inset-0 z-10" />
          <Dialog.Panel className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
            <div className="flex items-center justify-end">
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-gray-700"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="-mx-3 block rounded-lg py-2 px-3 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
                <div className="py-6">
                  {token ? (
                    <a
                      onClick={() => handleLogout()}
                      className="-mx-3 block cursor-pointer rounded-lg py-2.5 px-3 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                    >
                      Log out
                    </a>
                  ) : (
                    <a
                      href="/login"
                      className="-mx-3 block rounded-lg py-2.5 px-3 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                    >
                      Log in
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Dialog.Panel>
        </Dialog>
      </header>
      <Outlet />
    </>
  );
};

export default Layout;
