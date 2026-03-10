export const extractFileName = (link) => {
  try {
    const url = new URL(link);
    const parts = url.pathname.split("/");
    return parts[parts.length - 1];
  } catch (e) {
    return null;
  }
};

export const getDocumentTypeByProvider = (provider, type = null) => {
  let documentType = "agenda";

  switch (provider) {
    case "civic_clerk":
    case "on_base":
      documentType = type?.toLowerCase().includes("packet")
        ? "packet"
        : type?.toLowerCase().includes("minutes")
        ? "minutes"
        : "agenda";
      break;
    case "destiny":
      documentType = "interactive_html_agenda";
      break;
    case "people_speak":
      documentType = "other";
      break;
  }

  return documentType;
};
