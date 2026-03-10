import React from "react";
import { createBrowserRouter } from "react-router-dom";

import AuthGuard from "@/components/AuthGuard";
import Layout from "@/layouts/Layout";
import SideBarLayout from "@/layouts/SideBarLayout";
import Administration from "@/pages/Admin";
import ForgotPassword from "@/pages/Auth/ForgotPassword";
import Login from "@/pages/Auth/Login";
import Register from "@/pages/Auth/Register";
import ResetPassword from "@/pages/Auth/ResetPassword/index.js";
import Category from "@/pages/Category";
import Embed from "@/pages/Embed";
import HowTo from "@/pages/HowTo";
import { Draft as MinuteDraft } from "@/pages/Minute";
import {
  SessionCreate,
  SessionDetail,
  SessionImport,
  SessionIndexing,
  SessionList,
} from "@/pages/Session";
import {
  AccountSetting,
  AgendaSetting,
  CuepointSetting,
  PresentationSetting,
  ProfileSetting,
  SessionSetting,
  YoutubeSetting,
} from "@/pages/Setting";
import { ClientSetup, YoutubeSetup } from "@/pages/Setup";
import User from "@/pages/User";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Register />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/reset-password",
        element: <ForgotPassword />,
      },
      {
        path: "/reset-password/confirm/:uid/:token",
        element: <ResetPassword />,
      },
      {
        path: "/how",
        element: <HowTo />,
      },
      {
        element: (
          <AuthGuard>
            <SideBarLayout />
          </AuthGuard>
        ),
        children: [
          {
            path: "/sessions",
            element: <SessionList />,
          },
          {
            path: "/sessions/:id",
            element: <SessionDetail />,
          },
          {
            path: "/sessions/create",
            element: <SessionCreate />,
          },
          {
            path: "/sessions/import/:provider",
            element: <SessionImport />,
          },
          {
            path: "/categories",
            element: <Category />,
          },
          {
            path: "/required/setup",
            element: <ClientSetup />,
          },
          {
            path: "/youtube/setup",
            element: <YoutubeSetup />,
          },
          {
            path: "/embed",
            element: <Embed />,
          },
          {
            path: "/settings/presentation",
            element: <PresentationSetting />,
          },
          {
            path: "/settings/account",
            element: <AccountSetting />,
          },
          {
            path: "/settings/session",
            element: <SessionSetting />,
          },
          {
            path: "/settings/agenda",
            element: <AgendaSetting />,
          },
          {
            path: "/settings/youtube",
            element: <YoutubeSetting />,
          },
          {
            path: "/settings/cuepoint",
            element: <CuepointSetting />,
          },
          {
            path: "/settings/profile",
            element: <ProfileSetting />,
          },
          {
            path: "/users",
            element: <User />,
          },
          {
            path: "/administration",
            element: <Administration />,
          },
        ],
      },
    ],
  },
  {
    path: "/sessions/:id/indexing",
    element: (
      <AuthGuard>
        <SessionIndexing />
      </AuthGuard>
    ),
  },
  {
    path: "/sessions/:id/minutes/draft",
    element: (
      <AuthGuard>
        <MinuteDraft />
      </AuthGuard>
    ),
  },
]);

export default router;
