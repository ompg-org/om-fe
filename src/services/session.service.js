import { http } from "./base.service";

const SessionService = {
  list: (params) => {
    return http.get("/api/sessions/", { params });
  },
  create: (data) => {
    return http.post("/api/sessions/", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  get: (id) => {
    return http.get(`/api/sessions/${id}/`);
  },
  update: (id, data) => {
    return http.put(`/api/sessions/${id}/`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  partialUpdate: (id, data) => {
    return http.patch(`/api/sessions/${id}/`, data);
  },
  delete: (id) => {
    return http.delete(`/api/sessions/${id}/`);
  },
  captionList: (id) => {
    return http.get(`/api/sessions/${id}/captions/`);
  },
  ytCaptionSync: (id) => {
    return http.get(`/api/sessions/${id}/captions/yt-sync/`);
  },
  ytLiveStatus: (id) => {
    return http.get(`/api/sessions/${id}/yt-live-status/`);
  },
  ytLiveStart: (id) => {
    return http.post(`/api/sessions/${id}/yt-live-start/`);
  },
  ytLiveStop: (id) => {
    return http.post(`/api/sessions/${id}/yt-live-stop/`);
  },
  finalizeMinutes: (id) => {
    return http.post(`/api/sessions/${id}/minutes/finalize/`);
  },
  publishMinutes: (id) => {
    return http.post(`/api/sessions/${id}/minutes/publish/`);
  },
  unpublishMinutes: (id) => {
    return http.post(`/api/sessions/${id}/minutes/unpublish/`);
  },
  downloadMinPdf: (id) => {
    return http.get(`/api/sessions/${id}/minutes/pdf/`, {
      responseType: "blob",
    });
  },
};

export default SessionService;
