import axios from "axios";

const baseURL = import.meta.env.VITE_OMPG_API_URL;

const AuthService = {
  login: (data) => {
    return axios.post(`${baseURL}/auth/login/`, data);
  },
  register: (data) => {
    return axios.post(`${baseURL}/auth/registration/`, data);
  },
  resetPassword: (data) => {
    return axios.post(`${baseURL}/auth/password/reset/`, data);
  },
  resetPasswordConfirm: (data) => {
    return axios.post(`${baseURL}/auth/password/reset/confirm/`, data);
  },
  logout: () => {
    return axios.get(`${baseURL}/auth/logout/`);
  },
};

export default AuthService;
