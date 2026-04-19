const transcriptState = {
  running: false,
  intervalId: null,
  entries: [],
  seen: new Set()
};

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) {
    return new Date().toLocaleTimeString();
  }

  const h = Math.floor(seconds / 3600)
    .toString()
    .padStart(2, "0");
  const m = Math.floor((seconds % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function addEntry(time, text) {
  const cleaned = (text || "").replace(/\s+/g, " ").trim();
  if (!cleaned) {
    return;
  }

  const key = `${time}|${cleaned}`;
  if (transcriptState.seen.has(key)) {
    return;
  }

  transcriptState.seen.add(key);
  transcriptState.entries.push({ time, text: cleaned });
}

function captureFromVideoTracks() {
  const videos = document.querySelectorAll("video");

  videos.forEach((video) => {
    const tracks = Array.from(video.textTracks || []);
    tracks.forEach((track) => {
      const cues = track.activeCues ? Array.from(track.activeCues) : [];
      cues.forEach((cue) => {
        const start = Number.isFinite(cue.startTime)
          ? cue.startTime
          : Number(video.currentTime);
        addEntry(formatTime(start), cue.text);
      });
    });
  });
}

function captureFromYouTubeDom() {
  const nodes = document.querySelectorAll(
    ".ytp-caption-window-container .ytp-caption-segment"
  );

  if (!nodes.length) {
    return;
  }

  const text = Array.from(nodes)
    .map((node) => node.textContent || "")
    .join(" ")
    .trim();

  if (!text) {
    return;
  }

  const video = document.querySelector("video");
  const time = video ? formatTime(video.currentTime) : new Date().toLocaleTimeString();
  addEntry(time, text);
}

function tickCapture() {
  captureFromVideoTracks();
  captureFromYouTubeDom();
}

function startTranscript() {
  if (transcriptState.running) {
    return;
  }

  transcriptState.running = true;
  transcriptState.intervalId = window.setInterval(tickCapture, 500);
}

function stopTranscript() {
  transcriptState.running = false;
  if (transcriptState.intervalId) {
    window.clearInterval(transcriptState.intervalId);
    transcriptState.intervalId = null;
  }
}

function getTranscriptText() {
  return transcriptState.entries.map((item) => `[${item.time}] ${item.text}`).join("\n");
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.action === "startTranscript") {
    startTranscript();
    sendResponse({ ok: true });
    return;
  }

  if (message.action === "stopTranscript") {
    stopTranscript();
    sendResponse({ ok: true });
    return;
  }

  if (message.action === "getTranscript") {
    sendResponse({ transcript: getTranscriptText() });
  }
});
