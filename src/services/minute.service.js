import { http } from "./base.service";

const MinuteService = {
  list: (sessionId, params) => {
    return http.get(`/api/sessions/${sessionId}/cue-points/`, { params });
  },
  get: (sessionId, id) => {
    return http.get(`/api/sessions/${sessionId}/cue-points/${id}/`);
  },
  create: (sessionId, data) => {
    return http.post(`/api/sessions/${sessionId}/cue-points/`, data);
  },
  record_all: (sessionId) => {
    return http.post(`/api/sessions/${sessionId}/cue-points/record_all/`);
  },
  update: (sessionId, id, data) => {
    return http.patch(`/api/sessions/${sessionId}/cue-points/${id}/`, data);
  },
  bulk_update: (sessionId, data) => {
    return http.put(`/api/sessions/${sessionId}/cue-points/bulk_update/`, data);
  },
  bulk_shift: (sessionId, data) => {
    return http.put(`/api/sessions/${sessionId}/cue-points/bulk_shift/`, data);
  },
  delete: (sessionId, id) => {
    return http.delete(`/api/sessions/${sessionId}/cue-points/${id}/`);
  },
};

export default MinuteService;
