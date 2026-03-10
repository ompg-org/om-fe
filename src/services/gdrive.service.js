import { http } from "./base.service";

const GDriveService = {
  disconnect: () => {
    return http.post("/accounts/google_drive/disconnect/");
  },
};

export default GDriveService;
