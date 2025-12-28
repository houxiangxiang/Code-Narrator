"use client";

import React, { useState } from "react";

import Editor from "@monaco-editor/react";
import { GoogleGenAI } from "@google/genai";
import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";

import "./code-explainer.css";

const languages = ["JavaScript", "TypeScript", "Python", "C++", "Java"];

const elevent_labs_api_key = 'elevent_labs_api_key';
const gemini_api_key = 'gemini_api_key';

export const CodeExplainer: React.FC = () => {
  const [code, setCode] = useState<string>("");
  const [language, setLanguage] = useState<string>("JavaScript");
  const [result, setResult] = useState<string>("");
  const [showResult, setShowResult] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const conversationClient = new ElevenLabsClient({
    apiKey: elevent_labs_api_key,
    environment: "https://api.elevenlabs.io/",
  });

  const playSpeechStream = async(text:string) => {
    setIsPlaying(true);
    const mediaSource = new MediaSource();
    const audio = new Audio();
    audio.src = URL.createObjectURL(mediaSource);

    audio.onended = () => {
      setIsPlaying(false);
    }

    audio.play();

    mediaSource.addEventListener('sourceopen', async () => {
      const sourceBuffer = mediaSource.addSourceBuffer('audio/mpeg');
      const response = await conversationClient.textToSpeech.stream(
        "JBFqnCBsd6RMkjVDRZzb",
      {
        outputFormat: "mp3_44100_128",
        text: text,
        modelId: "eleven_multilingual_v2",
      });
      const reader = response.getReader();

      async function pump() {
        const {value, done } = await reader.read();
        if (done) {
          if (sourceBuffer.updating) {
            await new Promise(resolve => {
              sourceBuffer.addEventListener("updateend", resolve, {once: true});
            });
          }

          mediaSource.endOfStream();
          console.log("endOfStream called safely");
          return;
        }

        // Wait if buffer is updating
        await new Promise(resolve => {
          if (!sourceBuffer.updating) return resolve(null);
          sourceBuffer.addEventListener('updateend', resolve, {once: true });
        });

        const copy = new Uint8Array(value.byteLength);
        copy.set(value);
        sourceBuffer.appendBuffer(copy.buffer);
        pump();
      }
      pump();
    })
  }

  /*
  const playSpeech = async (text:string) => {
    const response = await conversationClient.textToSpeech.stream(
      "JBFqnCBsd6RMkjVDRZzb",
      {
        outputFormat: "mp3_44100_128",
        text: text,
        modelId: "eleven_multilingual_v2",
      }
    );
    const reader = response.getReader();
    const chunks: Uint8Array[] = [];

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      chunks.push(value);
    }

    const buffers: ArrayBuffer[] = chunks.map((u8) => {
      const copy = new Uint8Array(u8.byteLength);
      copy.set(u8);
      return copy.buffer;
    });

    const blob = new Blob(buffers, { type: "audio/mpeg" });
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    audio.play();
  };
  */

  const [ai] = useState(
    () =>
      new GoogleGenAI({
        apiKey: gemini_api_key,
      })
  );
  const callGenAI = async () => {
    const llm_prompt: string = `You are a friendly software engineer who explains code to another person in a casual, conversational way. 
Read the following code and explain it as if you are speaking to a colleague, 
so it can be read aloud as natural speech. 

- Use complete sentences. 
- Explain what the code does and why it works.
- Avoid technical lists; make it sound like you are talking to someone.
- You can include simple examples or analogies if it helps.
- Keep it concise and easy to understand.
- The whole explanation is not more than 100 words.

Code (language: ${language}):
${code}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: llm_prompt,
    });
    console.log(llm_prompt);
    console.log(response.text);
    setResult(response.text ?? "Result is undefined");
    return response.text;
  };

  const handleExplain = async () => {
    if (!code.trim()) {
      setError("Please paste some code to continue.");
      return;
    }

    setError("");
    setLoading(true);
    setResult("");

    try {
      const text = await callGenAI();
      // playSpeech(text ?? "");
      playSpeechStream(text ?? "");
    } catch (e: unknown) {
      const message =
        e instanceof Error ? e.message : "Unable to complete the request.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="code-explainer-container">
      <header>
        <h1>Code Explanation Assistant</h1>
        <p className="subtitle">
          Paste your code below and get a clear, step-by-step explanation.
        </p>
      </header>

      <section className="separator-top-16">
        <label htmlFor="language-select" className="field-label">
          Language
        </label>
        <select
          id="language-select"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          {languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </section>
      <section className="separator-top-16">
        <label>Please paste codes:</label>
        <div id="code-input" className="editor-wrapper">
          {code === "" && (
            <div className="editor-placeholder">Paste your code here...</div>
          )}
          <Editor
            language={language.toLowerCase()}
            value={code}
            onChange={(value: string | undefined) => setCode(value || "")}
            options={{
              fontSize: 14,
              minimap: { enabled: false },
              automaticLayout: true,
            }}
          ></Editor>
        </div>
      </section>

      <section className="separator-top-16 button-container">
        <button
          className="explain-code-button"
          onClick={handleExplain}
          disabled={loading || isPlaying}
        >
          {loading ? "Analyzing..." : isPlaying ? "Playing audio..." : "Explain Code"}
        </button>
        {isPlaying && <div className="audio-status">🔊 Audio is playing...</div>}
      </section>

      {error && <div className="error-prompt">Error: {error}</div>}

      {result && (
        <section className="separator-top-24">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2>Explain result</h2>
            <button onClick={() => setShowResult(!showResult)}>
              {showResult ? "Hide" : "Show"}
            </button>
          </div>
          {showResult && <pre className="code-pre">{result}</pre>}
          
        </section>
      )}
    </div>
  );
};
