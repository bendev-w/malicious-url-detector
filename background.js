const API_KEY = "3ddd9691929a8db143a676ec8f743ee757f715ef8da6d0b9b09bf89e0cc9090f";
const MALICIOUS_THRESHOLD = 1; // engines

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.type === "CHECK_URL") {
      const url = msg.url;
  
      fetch("https://www.virustotal.com/api/v3/urls", {
        method: "POST",
        headers: {
          "x-apikey": API_KEY,
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `url=${encodeURIComponent(url)}`
      })
        .then(res => res.json())
        .then(data => {
            console.log(data)
          const id = data.data.id;
          setTimeout(() => {
            fetch(`https://www.virustotal.com/api/v3/analyses/${id}`, {
              headers: { "x-apikey": API_KEY }
            })
              .then(res => res.json())
              .then(result => {
                console.log(result)
                const malicious = result.data.attributes.stats.malicious;
                sendResponse({ malicious: malicious >= MALICIOUS_THRESHOLD });
              });
          }, 10000); // Wait for VT scan
        });
  
      // Required for async response in service_worker
      return true;
    }
});