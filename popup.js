document.getElementById('checkUrlBtn').addEventListener('click', () => {
    chrome.tabs.query({ active: true, currentWindow: true }, async (tabs) => {
      const url = tabs[0].url;
  
      const response = await fetch("https://www.virustotal.com/api/v3/urls", {
        method: "POST",
        headers: {
          "x-apikey": "YOUR_API_KEY",
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `url=${encodeURIComponent(url)}`
      });
  
      const data = await response.json();
      const analysisId = data.data.id;
  
      // Wait briefly before getting the result
      setTimeout(async () => {
        const resultResponse = await fetch(
          `https://www.virustotal.com/api/v3/analyses/${analysisId}`,
          {
            headers: { "x-apikey": "YOUR_API_KEY" }
          }
        );
  
        const resultData = await resultResponse.json();
        const maliciousCount = resultData.data.attributes.stats.malicious;
  
        document.getElementById('result').innerText =
          maliciousCount > 0
            ? `⚠️ This URL is malicious! (${maliciousCount} engines flagged it)`
            : "✅ This URL seems safe.";
      }, 5000);
    });
  });
  