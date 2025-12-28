# AI Code Explainer Agent

An intelligent web application that leverages AI and voice technologies to explain code snippets in real-time. Built with Next.js, Google Generative AI, and ElevenLabs text-to-speech.

## Features

- 🤖 **AI-Powered Code Explanation**: Uses Google Generative AI (Gemini) to analyze and explain code snippets
- 🎤 **Voice Output**: Converts explanations to natural-sounding speech using ElevenLabs API
- 💬 **Interactive Conversation**: Real-time conversation agent integration for multi-turn interactions
- 🖥️ **Code Editor**: Monaco editor with syntax highlighting for multiple programming languages
- 📝 **Multi-Language Support**: Supports JavaScript, TypeScript, Python, C++, and Java
- 🎨 **Modern UI**: Built with React and Tailwind CSS for a responsive, modern interface

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org) with TypeScript
- **AI Services**:
  - [Google Generative AI](https://ai.google.dev/) - Code analysis and explanation
  - [ElevenLabs](https://elevenlabs.io/) - Text-to-speech conversion
- **UI Components**:
  - [Monaco Editor](https://github.com/suren-atoyan/monaco-react) - Code editor
  - [Tailwind CSS](https://tailwindcss.com/) - Styling
- **Styling**: PostCSS with Tailwind CSS v4

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- ElevenLabs API key
- Google Generative AI API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd test-agent
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the project root and add your API keys:
```env
NEXT_PUBLIC_ELEVENLABS_API_KEY=your_elevenlabs_api_key
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Project Structure

```
app/
├── page.tsx                  # Home page
├── layout.tsx               # Root layout
├── globals.css              # Global styles
├── components/
│   ├── code-explainer.tsx   # Main code explanation component
│   ├── conversation.tsx      # ElevenLabs conversation handler
│   └── google-gen-ai.tsx    # Google Generative AI integration
└── pages/
    └── code-explainer.tsx   # Code explainer page with styles
public/                      # Static assets
```

## Usage

1. **Select a Language**: Choose from JavaScript, TypeScript, Python, C++, or Java from the dropdown
2. **Write or Paste Code**: Use the Monaco editor to input code
3. **Get Explanation**: Click the "Explain" button to get an AI-generated explanation
4. **Listen to Explanation**: Click the speaker icon to have the explanation read aloud

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_ELEVENLABS_API_KEY` | API key for ElevenLabs text-to-speech |
| `NEXT_PUBLIC_GEMINI_API_KEY` | API key for Google Generative AI |

## Components Overview

### CodeExplainer
Main component that handles code input, language selection, and orchestrates the explanation generation and speech synthesis.

### Conversation
Manages ElevenLabs conversation API integration for real-time agent interactions with audio input/output.

### GoogleGenAI
Handles integration with Google's Generative AI API for code analysis and explanation generation.

## Hackathon Context

This project was built as part of the ElevenLabs Hackathon to demonstrate the integration of:
- Advanced AI code analysis capabilities
- Real-time voice synthesis
- Interactive agent conversations
- Modern web technologies

## Future Enhancements

- Support for additional programming languages
- Code syntax highlighting improvements
- Save and share explanation history
- Dark mode support
- Multi-file project analysis
- Real-time collaboration features

## License

This project is provided as-is for educational and hackathon purposes.

## Support

For issues, questions, or contributions, please open an issue or submit a pull request.

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Google Generative AI Documentation](https://ai.google.dev/docs)
- [ElevenLabs Documentation](https://elevenlabs.io/docs)
- [Monaco Editor Documentation](https://microsoft.github.io/monaco-editor/)
