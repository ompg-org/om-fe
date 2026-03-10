import { http } from "./base.service";

const UserService = {
  me: () => {
    return http.get("/api/users/me/");
  },
  updateAccount: (data) => {
    return http.put("/api/users/account/", data);
  },
  updateProfile: (data) => {
    return http.put("/api/users/profile/", data);
  },
  // admin api
  list: (params) => {
    return http.get("/api/users/", { params });
  },
  getUserNames: (params) => {
    return http.get("/api/users/usernames/", { params });
  },
  switchUser: (userId) => {
    return http.post(`/api/users/${userId}/switch/`);
  },
  blockUser: (userId) => {
    return http.get(`/api/users/${userId}/block/`);
  },
  unblockUser: (userId) => {
    return http.get(`/api/users/${userId}/unblock/`);
  },
  deleteUser: (userId) => {
    return http.delete(`/api/users/${userId}/`);
  },
  setCategories: (userId, categoryIds) => {
    return http.patch(`/api/users/${userId}/categories/`, {
      categories: categoryIds,
    });
  },
};

export default UserService;
