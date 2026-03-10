import { http } from "./base.service";

const ProviderService = {
  meetingList: (providerId, accountId) => {
    return http.get(`/api/sessions/providers/${providerId}/meetings/`, {
      params: {
        id: accountId,
      },
    });
  },
  meetingDetail: (providerId, accountId, meetingId) => {
    return http.get(
      `/api/sessions/providers/${providerId}/meetings/${meetingId}/`,
      {
        params: {
          id: accountId,
        },
      }
    );
  },
};

export default ProviderService;
