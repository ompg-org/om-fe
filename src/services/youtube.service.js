import { http } from "./base.service";

const YoutubeService = {
  disconnect: () => {
    return http.post("/accounts/youtube/disconnect/");
  },
  streamList: () => {
    return http.get("/api/youtube/streams/");
  },
};

export default YoutubeService;
