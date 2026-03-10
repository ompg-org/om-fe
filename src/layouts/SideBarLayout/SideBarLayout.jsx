import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import AsyncSelect from "react-select/async";

import { Disclosure } from "@headlessui/react";
import { ChevronRightIcon } from "@heroicons/react/24/solid";
import clsx from "clsx";

import { Button } from "@/components/index.js";
import { AuthService, UserService } from "@/services";
import { logout, setToken } from "@/store/slices/authSlice.js";

const navigation = [
  // you can add icon attribute to display icons
  { name: "Sessions", to: "/sessions" },
  {
    name: "Categories",
    to: "/categories",
  },
  {
    name: "Site & Embed Information",
    to: "/embed",
  },
  {
    name: "Settings",
    children: [
      { name: "Account", to: "/settings/account" },
      { name: "Profile", to: "/settings/profile" },
      { name: "Presentation", to: "/settings/presentation" },
      { name: "Sessions", to: "/settings/session" },
      { name: "Agenda", to: "/settings/agenda" },
      { name: "Youtube", to: "/settings/youtube" },
      { name: "Timestamping", to: "/settings/cuepoint" },
    ],
  },
];

const SideBarLayout = () => {
  const { client, username, email, client_owner, connection } = useSelector(
    ({ user }) => user
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const isAdmin = username === "admin";
  const isSBOwner = client_owner && connection?.includes("santabarbaraca");
  useEffect(() => {
    if (isAdmin) {
      UserService.getUserNames({ limit: 10 }).then((res) => {
        setUsers(res.data.results);
      });
    } else {
      setUsers([]);
    }
  }, [isAdmin]);

  const handleLogout = () => {
    AuthService.logout().then(() => {
      dispatch(logout());
    });
  };

  const switchLogin = (userId) => {
    UserService.switchUser(userId).then((res) => {
      dispatch(setToken(res.data.key));
      setTimeout(() => {
        navigate("/sessions");
      }, 1000);
    });
  };

  const loadUserList = (input) => {
    return UserService.getUserNames({ search: input, limit: 10 }).then(
      (res) => {
        return res.data.results.map(({ id, username }) => ({
          label: username,
          value: id,
        }));
      }
    );
  };

  return (
    <div className="mx-auto max-w-7xl grow grid-cols-4 gap-y-5 overflow-y-auto p-6 md:grid">
      <div>
        <div className="rounded-t bg-black p-3 text-center text-xl font-semibold text-white">
          {client?.domain?.title}
        </div>
        <div className="border-x-2 border-b border-slate-300 px-5 py-4">
          <p className="pb-1">Welcome back</p>
          <p className="font-semibold">{email}</p>
        </div>
        <nav className="flex flex-1 flex-col rounded-b-md border-2 border-t-0 border-slate-300 bg-white p-5 pt-3">
          <ul role="list" className="flex flex-1 flex-col">
            <li>
              <ul role="list" className="-mx-2 space-y-1">
                <li>
                  {client?.domain?.domain && (
                    <NavLink
                      to={`https://${client.domain.domain}`}
                      className="group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-gray-700 hover:bg-gray-50"
                      target="_blank"
                    >
                      View Frontend Site
                    </NavLink>
                  )}
                </li>
                {navigation.map((item) => (
                  <li key={item.name}>
                    {!item.children ? (
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          clsx(
                            isActive ? "bg-gray-50" : "hover:bg-gray-50",
                            "group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-gray-700"
                          )
                        }
                      >
                        {/*<item.icon*/}
                        {/*  className="h-6 w-6 shrink-0 text-gray-400"*/}
                        {/*  aria-hidden="true"*/}
                        {/*/>*/}
                        {item.name}
                      </NavLink>
                    ) : (
                      <Disclosure as="div">
                        {({ open }) => (
                          <>
                            <Disclosure.Button
                              className={clsx(
                                "hover:bg-gray-50",
                                "flex w-full items-center gap-x-3 rounded-md p-2 text-left text-sm font-semibold leading-6 text-gray-700"
                              )}
                            >
                              {/*<item.icon*/}
                              {/*  className="h-6 w-6 shrink-0 text-gray-400"*/}
                              {/*  aria-hidden="true"*/}
                              {/*/>*/}
                              {item.name}
                              <ChevronRightIcon
                                className={clsx(
                                  open
                                    ? "rotate-90 text-gray-500"
                                    : "text-gray-400",
                                  "ml-auto h-5 w-5 shrink-0"
                                )}
                                aria-hidden="true"
                              />
                            </Disclosure.Button>
                            <Disclosure.Panel as="ul" className="mt-1 px-2">
                              {item.children.map((subItem) => (
                                <li key={subItem.name}>
                                  {/* 44px */}
                                  <NavLink
                                    to={subItem.to}
                                    className={({ isActive }) =>
                                      clsx(
                                        isActive
                                          ? "bg-gray-50"
                                          : "hover:bg-gray-50",
                                        "block rounded-md py-2 pr-2 pl-9 text-sm leading-6 text-gray-700"
                                      )
                                    }
                                  >
                                    {subItem.name}
                                  </NavLink>
                                </li>
                              ))}
                            </Disclosure.Panel>
                          </>
                        )}
                      </Disclosure>
                    )}
                  </li>
                ))}
                {(!!isSBOwner || !!isAdmin) && (
                  <NavLink
                    to={isAdmin ? "/administration" : "/users"}
                    className={({ isActive }) =>
                      clsx(
                        isActive ? "bg-gray-50" : "hover:bg-gray-50",
                        "group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-gray-700"
                      )
                    }
                  >
                    Users
                  </NavLink>
                )}
                <li onClick={handleLogout} className="cursor-pointer">
                  <span className="group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-gray-700 hover:bg-gray-50">
                    Logout
                  </span>
                </li>
                {!!isAdmin && (
                  <li>
                    <div className="mt-4">
                      <p className="mb-2 text-2xl font-medium">Switch user</p>
                      <ul className="list-disc pl-6">
                        {users.map(({ id, username }) => (
                          <li
                            key={id}
                            className="cursor-pointer hover:underline"
                            onClick={() => switchLogin(id)}
                          >
                            {username}
                          </li>
                        ))}
                      </ul>
                      <AsyncSelect
                        loadOptions={loadUserList}
                        menuPortalTarget={document.body}
                        className="mt-3"
                        classNames={{
                          input: () => "shadow-none",
                        }}
                        onChange={setSelectedUser}
                        value={selectedUser}
                      />
                      <p className="mb-2 py-1 text-sm text-gray-500">
                        Enter username
                      </p>
                      <Button
                        onClick={() => {
                          if (selectedUser?.value) {
                            switchLogin(selectedUser.value);
                          }
                        }}
                      >
                        Switch
                      </Button>
                      {/*<div className="relative mt-3">*/}
                      {/*  <input*/}
                      {/*    className="block w-full rounded-md border border-gray-500 p-1 pr-12 text-gray-900 shadow-sm placeholder:text-gray-400 focus:outline-none sm:text-sm sm:leading-6"*/}
                      {/*    onChange={handleSearchUser}*/}
                      {/*    // value={String(time[attr]).padStart(2, "0")}*/}
                      {/*    // type="number"*/}
                      {/*    // min={0}*/}
                      {/*    // className="w-8 border-0 bg-transparent p-0 text-2xl [&::-webkit-inner-spin-button]:appearance-none"*/}
                      {/*    // onChange={(e) => handleTimeChange(e.target.value, attr)}*/}
                      {/*  />*/}
                      {/*  <div className="absolute inset-y-0 right-0 flex items-center border-l border-l-gray-500 px-3">*/}
                      {/*    <ArrowPathIcon className="h-5 w-5 text-gray-500" />*/}
                      {/*  </div>*/}
                      {/*</div>*/}
                    </div>
                  </li>
                )}
              </ul>
            </li>
          </ul>
        </nav>
      </div>
      <div className="col-span-3 px-7">
        <Outlet />
      </div>
    </div>
  );
};

export default SideBarLayout;
