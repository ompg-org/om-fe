const HowToDoc = ({ title, description, link }) => (
  <div className="py-2">
    <a
      href={link}
      target="_blank"
      className="text-2xl leading-10 text-blue-600 hover:underline"
    >
      {title}
    </a>
    <p>
      {description}{" "}
      <a href={link} className="text-blue-600 hover:underline">
        View the guide here.
      </a>
    </p>
  </div>
);

export default HowToDoc;
