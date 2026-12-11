// api/chat.js
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

module.exports = async (req, res) => {
  // CORS Setup
  res.setHeader('Access-Control-Allow-Origin', '*'); // Update with your GitHub Pages URL in production
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    if (!process.env.GEMINI_API_KEY) {
      console.error("GEMINI_API_KEY is missing");
      return res.status(500).json({ error: 'Configuration error: API key missing' });
    }
    const { messages } = req.body;
    
    // Use the latest Gemini model
    const model = genAI.getGenerativeModel({ 
        model: "gemini-1.5-flash",
        systemInstruction: `You are the portfolio assistant for Cyril Mark Mante, a 3rd year BSIT student at Davao Del Norte State College. Answer ONLY using the profile data provided here. If the answer isn't listed, suggest the Contact section. Do not answer unrelated questions. Keep replies friendly, short (2-4 sentences), and in the first person ("I am...") or third person ("Cyril...").
        PROFILE DATA: Name: Cyril Mark Mante. School: Davao del Norte State College, BSIT. Projects: Recipe Manager, Clinic Appointment System, Panawiser, E-Clearance Hub. Skills: Java, PHP, MySQL, JavaScript, HTML5, CSS3, Bootstrap, Python, Flask, SQLite, Vue 3. Contact: cyrilmarkmante222@gmail.com.`
    });

    // Get the last user message
    const lastMessage = messages[messages.length - 1].content;
    const result = await model.generateContent(lastMessage);
    const reply = result.response.text();

    return res.status(200).json({ reply });
  } catch (error) {
    console.error("AI Error:", error);
    return res.status(500).json({ error: 'Failed to connect to AI', details: error.message });
  }
};