import React, { useLayoutEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

import http from "@/services/base.service";
import { fetchSettings } from "@/store/slices/settingSlice.js";
import { clearUser, me } from "@/store/slices/userSlice.js";

const AuthGuard = ({ children }) => {
  const {
    auth: { token },
    user,
  } = useSelector(({ auth, user }) => ({
    auth,
    user,
  }));

  const dispatch = useDispatch();

  useLayoutEffect(() => {
    http.setToken(token);
    if (token) {
      dispatch(me())
        .unwrap()
        .then(() => {
          dispatch(fetchSettings());
        });
    } else {
      dispatch(clearUser());
    }
  }, [token]);

  useLayoutEffect(() => {
    if (user.client && user.client.domain) {
      http.setTenant(user.client.domain.domain);
    } else {
      http.setTenant("");
    }
  }, [user]);

  const { pathname } = useLocation();

  if (!token) {
    return <Navigate to="/login" replace={true} state={{ from: pathname }} />;
  }

  if (!user.client && pathname !== "/required/setup") {
    return <Navigate to="/required/setup" />;
  }

  if (user.client && pathname === "/required/setup") {
    return <Navigate to="/sessions" />;
  }

  return children;
};

export default AuthGuard;
