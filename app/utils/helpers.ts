export const truncateString = (text: string, maxLength: number, position: "start" | "end" | "middle" = "end", ellipsis: string = "...") => {
  if (text.length <= maxLength) return text;
  const charsToShow = maxLength - ellipsis.length;
  if (position == "middle") {
    const frontChars = Math.ceil(charsToShow / 2);
    const backChars = Math.floor(charsToShow / 2);
    return text.slice(0, frontChars) + ellipsis + text.slice(text.length - backChars);
  } else if (position == "start") {
    return ellipsis + text.slice(0, charsToShow);
  } else {
    return text.slice(0, charsToShow) + ellipsis;
  }
};

export const getErrorResponseMessage = (error: any, defaultMessage?: string) => {
  let message = defaultMessage || "Something went wrong, Please try again later!.";
  if (error && error.response && error.response.data && error.response.data.message && typeof error.response.data.message == "string") {
    message = error.response.data.message;
  }
  return message;
};
