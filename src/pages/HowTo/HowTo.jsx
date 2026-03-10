import addCategoryImg from "@/assets/add_a_category.jpg";
import addSessionImg from "@/assets/add_a_session.jpg";
import autoYtEventImg from "@/assets/auto-ye-event-creation-slate-wee.png";
import connectYtImg from "@/assets/connect_yt_account.jpg";
import createYtEventImg from "@/assets/create_a_yt_live_event.jpg";
import ytCaptionImg from "@/assets/edit_youtube_captions.jpg";
import embedCustomizeImg from "@/assets/how_to_embed_customize.jpg";
import minutesSmallImg from "@/assets/minutes-small.jpg";
import { PageHeader } from "@/components";
import HowToDoc from "@/pages/HowTo/HowToDoc.jsx";

import HowToVideo from "./HowToVideo.jsx";

const HowTo = () => {
  const videos = [
    {
      id: 1,
      label: "Add a Category",
      videoLink: "https://www.youtube.com/watch?v=oEyS406CiJA",
      thumbnail: addCategoryImg,
    },
    {
      id: 2,
      label: "Add a Session",
      videoLink: "https://www.youtube.com/watch?v=nrzEgyBOuO8",
      thumbnail: addSessionImg,
    },
    {
      id: 3,
      label: "Connect your YouTube Account",
      videoLink: "https://www.youtube.com/watch?v=Qn4NaHx-NwI",
      thumbnail: connectYtImg,
    },
    {
      id: 4,
      label: "Create a YouTube Live Event",
      videoLink: "https://www.youtube.com/watch?v=x-Pq6WVbNgw",
      thumbnail: createYtEventImg,
    },
    {
      id: 5,
      label: "How to Embed or Customize your Site",
      videoLink: "https://www.youtube.com/watch?v=353bNeZizaA",
      thumbnail: embedCustomizeImg,
    },
    {
      id: 6,
      label: "How to Index Agendas & Take Minutes",
      videoLink: "https://youtu.be/I6lRoDgZZVg",
      thumbnail: minutesSmallImg,
    },
    {
      id: 7,
      label: "Enable Automatic YouTube Event Creation",
      videoLink: "https://youtu.be/9lgJc8yShTU",
      thumbnail: autoYtEventImg,
    },
    {
      id: 8,
      label: "Edit Closed Captions in YouTube",
      videoLink: "https://youtu.be/vzv8AbvUcdA",
      thumbnail: ytCaptionImg,
    },
  ];

  const docs = [
    {
      id: 1,
      title: "Meeting Process Outline",
      description:
        "This is a quick-start guide for running a meeting using Open.Media.",
      link: "https://docs.google.com/document/d/1EZMXvPrJJBuThIuPpHkFS3TY6JcoLMoaHxj0sUcPKtk/edit?usp=sharing",
    },
    {
      id: 2,
      title: "Setting up YouTube",
      description:
        "This guide covers the entire process of signing up for an account and configuring it for use with Open.Media.",
      link: "https://docs.google.com/document/d/1dOMZGmC1lcE1__Y1Ffnp0VTBQq8LrhBn_R4Kn3LHtBQ/edit?usp=sharing",
    },
    {
      id: 3,
      title: "Enable Automatic YouTube Event Creation",
      description:
        "Learn how to set up your Open.Media account to automatically create YouTube Live Events when you create a Session.",
      link: "https://docs.google.com/document/d/1bybQ4VD36PCdXuARgCWAWSrq_0M7hBUTey185nu_63U/edit?usp=sharing",
    },
    {
      id: 4,
      title: "Minutes & Agenda Timestamping Workflow",
      description:
        "Learn to start a meeting, timestamp agenda items, and take minutes in the new Minutes interface.",
      link: "https://docs.google.com/document/d/1fOS4vKbEciPuSxbGqzXRdfZbI8EZLo0ls0qbfGpbyjc/edit",
    },
    {
      id: 5,
      title: "Automatically Start & Stop Meetings",
      description:
        "Configure your Open.Media account to automatically start and stop meetings.",
      link: "https://docs.google.com/document/d/1Z7ENCX4t2P_UnBQAG0ciZeQvVYpPoZ4twXt3W5uy4Yw/edit",
    },
    {
      id: 6,
      title: "Live Streaming & Agenda Timestamping Workflow",
      description:
        "This guide covers the process of starting a live stream in YouTube, attaching agenda documents to a new session in Open.Media, and timestamping the agenda items during the meeting.",
      link: "https://docs.google.com/document/d/1y9FrQaCWl1AhgV6WKQlJPQX7JNlgesOo2hNm6NwSw94/edit?usp=sharing",
    },
    {
      id: 7,
      title: "Equipment Guide (Cameras, Encoders, and more)",
      description:
        "This guide provides some recommendations on hardware that can be used with YouTube and Open.Media.",
      link: "https://docs.google.com/document/d/1Pt0-bRtEyQZe4KpVRObP4nKc1LRpDUmamHMbzeavCoY/edit?usp=sharing",
    },
    {
      id: 8,
      title: "Frequently Asked Questions / Troubleshooting",
      description:
        "This guide contains dozens of questions that we have received in the past about both the Open.Media system and YouTube.",
      link: "https://docs.google.com/document/d/1tZVvAtNZVqEQNUrWLYUF7F1dT9MbIINJ7F-A_A_oG3U/edit?usp=sharing",
    },
    {
      id: 9,
      title: "Configuring Wirecast for YouTube Live Streaming",
      description:
        "Wirecast is one option for encoding and streaming content to YouTube from a computer that is receiving camera feeds. This guide covers the process of connecting/streaming Wirecast to a YouTube Live event.",
      link: "https://docs.google.com/document/d/1k9s_kcfLXil2OCgzpFRzHA8v1IG07ZxeLFG8bq5zyEE/edit?usp=sharing",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl grow overflow-y-auto p-10">
      <PageHeader title="How To" />
      <p className="text-2xl">Videos</p>
      <div className="mb-16 grid-cols-4 gap-5 px-32 md:grid">
        {videos.map(({ id, label, videoLink, thumbnail }) => (
          <HowToVideo
            key={id}
            label={label}
            videoLink={videoLink}
            thumbnail={thumbnail}
          />
        ))}
      </div>
      <p className="mb-4 text-2xl">Documentation</p>
      <div>
        {docs.map(({ id, title, description, link }) => (
          <HowToDoc
            key={id}
            title={title}
            description={description}
            link={link}
          />
        ))}
        <div className="pt-10">
          If there is a topic you would like to see covered or you have
          questions that are not covered in the guides, please email{" "}
          <a
            href="mailto:support@open.media"
            className="text-blue-600 hover:underline"
          >
            support@open.media
          </a>
          .
        </div>
      </div>
    </div>
  );
};

export default HowTo;
