import axios from "axios";

import { store } from "@/store";
import { logout } from "@/store/slices/authSlice";

const StatusCode = {
  Unauthorized: 401,
  Forbidden: 403,
};

class Base {
  instance = null;

  get http() {
    return this.instance ?? this.initInstance();
  }

  initInstance() {
    const headers = {
      "Content-Type": "application/json",
    };

    this.instance = axios.create({
      baseURL: import.meta.env.VITE_OMPG_API_URL,
      headers,
    });

    this.instance.interceptors.response.use(
      (response) => response,
      (error) => {
        return this.handleError(error.response);
      }
    );

    return this.instance;
  }

  handleError(errorResponse) {
    const { status } = errorResponse;

    switch (status) {
      case StatusCode.Forbidden: {
        store.dispatch(logout());
        break;
      }
      case StatusCode.Unauthorized: {
        store.dispatch(logout());
        break;
      }
    }

    return Promise.reject(errorResponse);
  }

  setToken(token) {
    if (this.instance == null) {
      this.initInstance();
    }
    if (!token) {
      delete this.instance.defaults.headers.common.Authorization;
      return;
    }
    this.instance.defaults.headers.common.Authorization = `Token ${token}`;
  }

  setTenant(domain) {
    if (this.instance == null) {
      this.initInstance();
    }
    if (!domain) {
      this.instance.defaults.baseURL = import.meta.env.BASE_URL;
      return;
    }
    this.instance.defaults.baseURL = import.meta.env.DEV
      ? `http://${domain}:8000`
      : `https://${domain}`;
  }
}
// export const { http } = new Base();
const BaseAPI = new Base();

export const { http } = BaseAPI;
export default BaseAPI;
