import { http } from "./base.service";

const AgendaItemService = {
  list: (sessionId) => {
    return http.get(`/api/sessions/${sessionId}/agenda-items/`);
  },
  rebuild: (sessionId) => {
    return http.post(`/api/sessions/${sessionId}/agenda-items/rebuild/`);
  },
  update: (sessionId, id, data) => {
    return http.patch(`/api/sessions/${sessionId}/agenda-items/${id}/`, data);
  },
  delete: (sessionId, id) => {
    return http.delete(`/api/sessions/${sessionId}/agenda-items/${id}/`);
  },
};

export default AgendaItemService;
