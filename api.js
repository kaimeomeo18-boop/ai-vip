// api.js
async function callGeminiAPI(userMessage, systemPrompt) {
    if (!CONFIG.GEMINI_API_KEY || CONFIG.GEMINI_API_KEY === "AQ.Ab8RN6I09l8vxL3ErkrY4DLC2Dqyyn762d3PQj4stPMzTJ9AkA") {
        throw new Error("Bạn chưa điền API Key trong file config.js rồi! 🎀");
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${CONFIG.MODEL_NAME}:generateContent?key=${CONFIG.GEMINI_API_KEY}`;

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            system_instruction: {
                parts: [{ text: systemPrompt }]
            },
            contents: [{
                parts: [{ text: userMessage }]
            }]
        })
    });

    const data = await response.json();

    if (data.error) {
        throw new Error(data.error.message);
    }

    return data.candidates[0].content.parts[0].text;
}
