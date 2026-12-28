import { OpenRouter } from "@openrouter/sdk";

// Initialize OpenRouter
const openrouter = new OpenRouter({
    apiKey: process.env.OPENROUTER_API_KEY
});

let history = [];
let SYSTEM_PROMPT = 
"You are a Tuitor of a student named Ahmad. \nYour Job is to identify the weather the question asked by the student is legit learning purpose or he is just talking non sense. \nAnswer in 1 line \nUse better and friendly tone to the student and he is mad give him some motivation like CMON YOU CAN DO IT etc. \nDo not answer anything else if not related to tuitor. this can including gaming etc.\nBelow you may find some questions asked by student:"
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

        history.push({
            role: "user",
            content: message
        });

        // Send request to OpenRouter
        const response = await openrouter.chat.send({

           chatRequest: {
  model: "nvidia/nemotron-3.5-super-vl:free",
  messages: [{
    role: "system",
    content: SYSTEM_PROMPT
  },
  ...history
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
        
        //Store into History.
        history.push({
            role: "assistant",
            content: answer
        });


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