const HowToVideo = ({ label, videoLink, thumbnail }) => (
  <div className="flex flex-col items-center">
    <a
      href={videoLink}
      target="_blank"
      className="flex h-36 items-center justify-center text-center hover:underline"
    >
      <div>{label}</div>
    </a>
    <a href={videoLink} target="_blank" className="border border-blue-400">
      <img src={thumbnail} />
    </a>
  </div>
);

export default HowToVideo;
