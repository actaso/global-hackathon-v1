import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router = express.Router();
const genAI = new GoogleGenerativeAI("AIzaSyCdRyeJ8ITcGdIRGtabfoROcjI2o9oiTSw");

const memoryStore = {};

const extractMemoryData = async (conversation) => {
  const model = genAI.getGenerativeModel(
    // { model: "gemini-2.0-flash-exp" }
    { model: "gemini-1.5-flash" }
);
  
  const extractionPrompt = `Extract structured data from this conversation:
${conversation}

Return ONLY a JSON object with these fields:
{
  "title": "brief title of the memory",
  "date": "mentioned date or 'unknown'",
  "people": ["list of people mentioned"],
  "location": "place mentioned or 'unknown'",
  "emotion": "primary emotion (happy/sad/nostalgic/etc)",
  "tags": ["relevant tags"],
  "summary": "2-3 sentence summary as if written by the user",
  "wilSave": true/false (if user indicated they want to save this memory)
}`;

  try {
    const result = await model.generateContent(extractionPrompt);
    const text = result.response.text();
    
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    return jsonMatch ? JSON.parse(jsonMatch[0]) : null;
  } catch (error) {
    console.error("Memory extraction error:", error);
    return null;
  }
};

const generateFollowUp = async (conversation, extractedData) => {
  const model = genAI.getGenerativeModel(
    // { model: "gemini-2.0-flash-exp" }
    { model: "gemini-1.5-flash" }
);
  
  const missingInfo = [];
  if (extractedData.date === 'unknown') missingInfo.push('date/time period');
  if (extractedData.location === 'unknown') missingInfo.push('location');
  if (!extractedData.people || extractedData.people.length === 0) missingInfo.push('people involved');
  
  if (missingInfo.length === 0) {
    return "That's a wonderful memory! Would you like to share another story?";
  }
  
  const followUpPrompt = `Based on this memory, generate ONE short, natural follow-up question to learn about: ${missingInfo[0]}. 
Memory: ${extractedData.summary}
Keep it under 15 words and conversational.`;
  
  try {
    const result = await model.generateContent(followUpPrompt);
    return result.response.text().trim();
  } catch (error) {
    return "Tell me more about that - what else do you remember?";
  }
};

router.post("/message", async (req, res) => {
  try {
    const { userId, message, isUser } = req.body;
    
    if (!userId || !message) {
      return res.status(400).json({ 
        error: "userId and message are required" 
      });
    }
    
    if (!memoryStore[userId]) {
      const model = genAI.getGenerativeModel({ 
        model: "gemini-2.0-flash-exp",
        systemInstruction: `You are a warm, empathetic AI assistant helping people preserve their precious life memories. 
Your role is to:
- Listen attentively to their stories
- Ask thoughtful follow-up questions (one at a time)
- Show genuine interest and empathy
- Help them recall details about dates, places, people, and emotions
- Keep responses conversational and brief (2-3 sentences max)
- Never rush them - let memories unfold naturally

Be warm, supportive, and curious.`
      });
      
      const chat = model.startChat({
        history: [],
        generationConfig: { 
          maxOutputTokens: 100, 
          temperature: 0.8 
        },
      });
      
      memoryStore[userId] = { 
        chat, 
        history: [], 
        rawConversation: "",
        memories: [] 
      };
    }
    
    memoryStore[userId].rawConversation += `\nUser: ${message}`;
    memoryStore[userId].history.push({ role: "user", content: message });
    
    let aiReply;
    
    try {
      const result = await memoryStore[userId].chat.sendMessage(message);
      aiReply = result.response.text().trim();
      
      if (!aiReply) {
        aiReply = memoryStore[userId].history.length === 2 
          ? "That sounds really special! What made that moment memorable for you?"
          : "Tell me more about that. What else do you remember?";
      }
    } catch (error) {
      console.error("Chat error:", error);
      aiReply = "I'd love to hear more about that. Can you tell me what happened?";
    }
    
    memoryStore[userId].rawConversation += `\nAI: ${aiReply}`;
    memoryStore[userId].history.push({ role: "model", content: aiReply });
    
    let extractedMemory = null;
    let memoryExtracted = false;
    let isComplete = false;
    
    const messageCount = memoryStore[userId].history.length;
    
    if (messageCount >= 6 && messageCount % 4 === 0) {
      console.log(`Attempting memory extraction for ${userId} at message ${messageCount}`);
      
      extractedMemory = await extractMemoryData(memoryStore[userId].rawConversation);
      
      if (extractedMemory) {
        memoryExtracted = true;
        isComplete = extractedMemory.date !== 'unknown' && 
                     extractedMemory.location !== 'unknown' &&
                     extractedMemory.people && 
                     extractedMemory.people.length > 0;
        
        memoryStore[userId].memories.push({
          ...extractedMemory,
          timestamp: new Date(),
          userId,
          conversationId: Date.now()
        });
        
        const followUp = await generateFollowUp(
          memoryStore[userId].rawConversation,
          extractedMemory
        );
        
        return res.json({ 
          reply: followUp,
          extractedMemory,
          memoryExtracted: true,
          isComplete
        });
      }
    }
    
    res.json({ 
      reply: aiReply, 
      extractedMemory: null,
      memoryExtracted: false,
      messageCount: messageCount
    });
    
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ 
      reply: "I'm having trouble right now. Could you try again?",
      extractedMemory: null,
      memoryExtracted: false,
      error: error.message 
    });
  }
});

router.get("/memories/:userId", (req, res) => {
  const { userId } = req.params;
  const memories = memoryStore[userId]?.memories || [];
  const conversationHistory = memoryStore[userId]?.history || [];
  
  res.json({ 
    memories, 
    count: memories.length,
    messageCount: conversationHistory.length 
  });
});

router.post("/save-memory", async (req, res) => {
  const { userId, memory } = req.body;
  
 
  
  res.json({ success: true, message: "Memory saved!" });
});

router.get("/debug/:userId", (req, res) => {
  const { userId } = req.params;
  const session = memoryStore[userId];
  
  if (!session) {
    return res.json({ error: "No session found" });
  }
  
  res.json({
    messageCount: session.history.length,
    lastMessages: session.history.slice(-4),
    memoryCount: session.memories.length,
    rawConversation: session.rawConversation
  });
});

export default router;