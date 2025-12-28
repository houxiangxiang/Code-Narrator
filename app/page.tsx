import { Conversation } from "./components/conversation";
import { GenAI } from "./components/google-gen-ai";
import { CodeExplainer } from "./pages/code-explainer";

export default function Home() {
  return (
    /*
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold mb-8 text-center">
          ElevenLabs Agents
        </h1>
        <Conversation />
      </div>
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Google Gen AI
        </h1>
        <GenAI />
      </div>
    </main>
    */
    <main>
      <CodeExplainer />
    </main>
  );
}
