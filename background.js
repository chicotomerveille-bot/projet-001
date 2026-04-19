chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.action !== "downloadTranscript") {
    return;
  }

  const blob = new Blob([message.transcript || ""], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  chrome.downloads.download(
    {
      url,
      filename: message.filename || "transcription.txt",
      saveAs: true
    },
    () => {
      URL.revokeObjectURL(url);
      sendResponse({ ok: true });
    }
  );

  return true;
});
