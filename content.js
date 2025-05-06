chrome.runtime.sendMessage({ type: "CHECK_URL", url: window.location.href }, (response) => {
    if (response?.malicious) {
      document.documentElement.innerHTML = ''; // Clear current page
      window.location.href = chrome.runtime.getURL("warning.html") + `?original=${encodeURIComponent(window.location.href)}`;
    }
  });
  