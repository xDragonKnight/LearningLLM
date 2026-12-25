import { useState } from "react";
import { sendMessage } from "./services/api";
import "./App.css";

function App() {

    const [message, setMessage] = useState<string>("");
    const [answer, setAnswer] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {

        e.preventDefault();

        if (!message.trim() || loading) return;

        try {
            setLoading(true);
            setError("");
            setAnswer("");

            const data = await sendMessage(message);

            setAnswer(data.answer);

        } catch (err: unknown) {

            console.error(err);
            setError("Something went wrong. Please try again.");

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app">
            <div className="chat-container">

                <h1>My AI Chat</h1>
                <p>Connected to OpenRouter</p>

                <form onSubmit={handleSubmit}>

                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Ask the AI anything..."
                        rows={4}
                    />

                    <button
                        type="submit"
                        disabled={loading || !message.trim()}
                    >
                        {loading ? "Thinking..." : "Send Message"}
                    </button>

                </form>

                {loading && <p>AI is thinking...</p>}

                {error && <p className="error">{error}</p>}

                {answer && (
                    <div className="response">
                        <h3>AI Response</h3>
                        <p>{answer}</p>
                    </div>
                )}

            </div>
        </div>
    );
}

export default App;