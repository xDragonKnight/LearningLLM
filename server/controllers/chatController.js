import { OpenRouter } from "@openrouter/sdk";

// Initialize OpenRouter
const openrouter = new OpenRouter({
    apiKey: process.env.OPENROUTER_API_KEY
});

// Controller function
export const sendMessage = async (req, res) => {

    try {

        // Extract message from frontend request
        const { message } = req.body;

        // Validate input
        if (!message || typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                success: false,
                error: "Please provide a valid message."
            });
        }

        // Send request to OpenRouter
        const response = await openrouter.chat.send({

           chatRequest: {
  model: "nvidia/nemotron-3.5-super-vl:free",
  messages: [
    { role: "user", content: message }
  ],
  stream: false,

  reasoning: {
    effort: "none"
  },

  provider: {
    only: ["nvidia"],
    allow_fallbacks: false
  }
}

        });

        // Extract AI response
        const answer = response.choices[0]?.message?.content;

        // Send response back to frontend
        return res.status(200).json({
            success: true,
            answer: answer
        });

    } catch (error) {

        console.error("OpenRouter Error:", error);

        return res.status(500).json({
            success: false,
            error: "Failed to communicate with the AI."
        });

    }

};