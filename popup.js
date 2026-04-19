async function withActiveTab(fn) {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) {
    throw new Error("Aucun onglet actif trouvé.");
  }
  return fn(tab.id);
}

async function sendToTab(message) {
  return withActiveTab((tabId) => chrome.tabs.sendMessage(tabId, message));
}

function setStatus(message) {
  document.getElementById("status").textContent = message;
}

document.getElementById("start").addEventListener("click", async () => {
  try {
    await sendToTab({ action: "startTranscript" });
    setStatus("Capture démarrée.");
  } catch (error) {
    setStatus(`Erreur: ${error.message}`);
  }
});

document.getElementById("stop").addEventListener("click", async () => {
  try {
    await sendToTab({ action: "stopTranscript" });
    setStatus("Capture arrêtée.");
  } catch (error) {
    setStatus(`Erreur: ${error.message}`);
  }
});

document.getElementById("download").addEventListener("click", async () => {
  try {
    const result = await sendToTab({ action: "getTranscript" });
    const transcript = result?.transcript || "";
    if (!transcript.trim()) {
      setStatus("Aucune transcription disponible.");
      return;
    }

    await chrome.runtime.sendMessage({
      action: "downloadTranscript",
      transcript,
      filename: `transcription-${new Date().toISOString().replace(/[:.]/g, "-")}.txt`
    });
    setStatus("Transcription téléchargée.");
  } catch (error) {
    setStatus(`Erreur: ${error.message}`);
  }
});
