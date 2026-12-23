export const SITE = "https://babar-ali-portfolio.vercel.app";

/** Optional: set NEXT_PUBLIC_CONTACT_EMAIL to show an address in the contact section. */
export const EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

export const LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/babar1438" },
  { label: "GitHub", href: "https://github.com/BraWler66" },
  { label: "WhatsApp", href: "https://wa.link/2xw5zy" },
];

/** This work is under NDA: describe what it does, never name the product. */
export const WORK = [
  {
    name: "Source-cited Q&A platform",
    from: "A question", to: "An answer with page references",
    text: "I rebuilt how 20+ reference works are split, checked and indexed, then built the evaluation tool that catches wrong references and misattributed quotes.",
    tools: "Python, FastAPI, LangGraph, Pinecone, PostgreSQL",
  },
  {
    name: "Fact-checking browser extension",
    from: "Text, image or screenshot", to: "A check against cited sources",
    text: "Lead developer from first commit to release, including Google and Apple login and a backend with 400+ tests.",
    tools: "React, TypeScript, Manifest V3, FastAPI",
  },
  {
    name: "AI assistant for Android and web",
    from: "A typed question or a photo", to: "A streamed answer",
    text: "I shipped the Android releases: live streaming, fact-check cards, image input, screen-reader support and an interface in 20 languages.",
    tools: "Kotlin, Jetpack Compose, React",
  },
  {
    name: "Travel itinerary engine",
    from: "Interests and a budget", to: "A multi-city trip",
    text: "Main contributor to an API that weighs what travellers like against distance and live hotel availability.",
    tools: "FastAPI, PostgreSQL/PostGIS, Gemini, Docker, AWS",
  },
  {
    name: "WhatsApp travel assistant",
    from: "A WhatsApp message", to: "Trip details, or a person",
    text: "A multilingual agent that remembers the conversation, looks trips up by booking code and hands over to human agents.",
    tools: "FastAPI, Gemini, PostgreSQL",
  },
  {
    name: "Voice receptionist prototype",
    from: "A spoken request", to: "A booked appointment",
    text: "A real-time speech pipeline that answers from business documents and only books once the caller confirms.",
    tools: "Pipecat, WebRTC, Deepgram, Gemini, Cartesia, Next.js",
  },
];

export const SKILLS = [
  ["LLMs and agents", "LangGraph, LangChain, LlamaIndex, Pydantic AI, RAG, evaluation, LoRA/QLoRA"],
  ["Machine learning", "PyTorch, TensorFlow, Hugging Face Transformers, OpenCV, YOLOv8, reinforcement learning"],
  ["Serving and cloud", "FastAPI, Docker, AWS, Nginx, vLLM, Ollama, ONNX, Modal, Replicate"],
  ["Languages and data", "Python, TypeScript, Kotlin, C++, SQL, PostgreSQL, PostGIS, Pinecone"],
  ["Apps", "React, Next.js, Jetpack Compose, Chrome extensions"],
];
