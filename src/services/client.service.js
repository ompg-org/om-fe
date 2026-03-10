import { http } from "./base.service";

const ClientService = {
  create: (data) => {
    return http.post("/api/client/", data);
  },
  userList: (params) => {
    return http.get("/api/client/users/", { params });
  },
};

export default ClientService;
