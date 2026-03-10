import { http } from "./base.service";

const SettingService = {
  get: () => {
    return http.get("/api/settings/");
  },
  update: (data) => {
    return http.patch("/api/settings/", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
};

export default SettingService;
