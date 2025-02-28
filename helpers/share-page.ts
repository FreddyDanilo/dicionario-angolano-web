const SHARE = {
  TO_FACEBOOK: "http://www.facebook.com/sharer.php",
  TO_WHATSAPP: "https://api.whatsapp.com/send?text=",
  TO_TWITTER: "https://twitter.com/intent/tweet?",
  TO_TELEGRAM: "https://telegram.me/share/url?",
};

export const sharePage = (name: string, title: string) => {
  const CURRENT_URL = window.location.href;
  const formattedTitle = title.trimStart().trimEnd();

  let query;

  if (name === "facebook") {
    query = `${SHARE.TO_FACEBOOK}?u=${CURRENT_URL}&quote=${encodeURI(
      formattedTitle,
    )}`;
  } else if (name === "whatsapp") {
    query = `${SHARE.TO_WHATSAPP}*${formattedTitle}*

📖 Acessa aqui
${CURRENT_URL}`;
  } else if (name === "twitter") {
    query = `${SHARE.TO_TWITTER}url=${CURRENT_URL}&text=${formattedTitle}`;
  } else if (name === "email") {
    query = `mailto:?Subject=DudoPost&body=${formattedTitle}

📖 Acessa aqui
${CURRENT_URL}`;
  } else if (name === "telegram") {
    query = `${SHARE.TO_TELEGRAM}url=${CURRENT_URL}&text=${formattedTitle}`;
  } else {
    return alert("Opps, ocorreu um erro ao partilhar!");
  }

  window.open(encodeURI(String(query)), "_blank");
};
