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
  { name: "Source-cited Q&A", fact: "20+ reference works, with a tool that catches wrong citations", from: "Question", to: "Answer with page references" },
  { name: "Fact-checking extension", fact: "Lead developer, first commit to release, 400+ backend tests", from: "Text or screenshot", to: "Check against sources" },
  { name: "Android and web assistant", fact: "Shipped the Android releases, in 20 languages", from: "Text or photo", to: "Streamed answer" },
  { name: "Travel itinerary engine", fact: "Main contributor, using live hotel availability", from: "Interests and budget", to: "Multi-city trip" },
  { name: "WhatsApp travel agent", fact: "Multilingual, remembers the conversation", from: "WhatsApp message", to: "Trip details or a person" },
  { name: "Voice receptionist", fact: "Prototype, books only once the caller confirms", from: "Spoken request", to: "Booked appointment" },
];

export const SKILLS = [
  ["LLMs and agents", "LangGraph, LangChain, LlamaIndex, Pydantic AI, RAG, evaluation, LoRA/QLoRA"],
  ["Machine learning", "PyTorch, TensorFlow, Hugging Face Transformers, OpenCV, YOLOv8, reinforcement learning"],
  ["Serving and cloud", "FastAPI, Docker, AWS, Nginx, vLLM, Ollama, ONNX, Modal, Replicate"],
  ["Languages and data", "Python, TypeScript, Kotlin, C++, SQL, PostgreSQL, PostGIS, Pinecone"],
  ["Apps", "React, Next.js, Jetpack Compose, Chrome extensions"],
];

export type Build = { icon: string; name: string; text: string; tools: string; repo?: string };

export const BUILDS: Build[] = [
  { icon: "file", name: "PDF chatbot", text: "Upload a PDF and ask it questions, with retrieval over the document.", tools: "LangChain, DeepSeek, Gradio" },
  { icon: "chat", name: "Web chatbot", text: "A conversational assistant with memory and tool use.", tools: "LangChain, FastAPI, React" },
  { icon: "phone", name: "WhatsApp automations", text: "Bots for lead capture, reminders and customer support.", tools: "Twilio, Python, n8n" },
  { icon: "scan", name: "Kidney CT classifier", text: "Tells cysts, stones and tumours apart in CT scans.", tools: "Python, CNN", repo: "Deep-Learning-Based-Detection-of-Kidney-Abnormalities-from-CT-Scans" },
  { icon: "route", name: "Line-following robot", text: "Follows a black line using infrared sensors, in simulation.", tools: "Webots, Python", repo: "Line_Following_Robot" },
  { icon: "radar", name: "Wall-following robot", text: "Keeps to a wall and avoids obstacles. Semester team project.", tools: "Webots, Python", repo: "WALL_FOLLOWING_ROBOT" },
  { icon: "bin", name: "Smart waste bin", text: "Sorts rubbish from recycling with a small CNN and a servo lid.", tools: "Raspberry Pi, TensorFlow Lite" },
  { icon: "shield", name: "Insurance premium calculator", text: "Machine learning semester project, team of two.", tools: "Python", repo: "Insurance_Premium_Calculator" },
  { icon: "calendar", name: "Padel court booking", text: "Live slot availability, payments and player profiles.", tools: "Next.js, Stripe, PostgreSQL" },
  { icon: "wallet", name: "Expense manager", text: "Categorised spending, budget alerts and monthly reports.", tools: "React, Node.js, MongoDB" },
  { icon: "cart", name: "Shop catalogue crawler", text: "Collects product listings, reworks them and publishes to WooCommerce.", tools: "Scrapy, Selenium, WordPress API" },
  { icon: "chart", name: "Data dashboards", text: "Interactive business dashboards with drill-downs and KPIs.", tools: "Power BI, Pandas, Plotly" },
];

/** The three places in the VR project. Pictures come from the app itself. */
export const PLACES = [
  { image: 'vr-shore', name: 'The shore', text: 'Breathe with the sea while the sun comes up.' },
  { image: 'vr-lake', name: 'The lake of stars', text: 'Rest your eyes on one star under a galaxy.' },
  { image: 'vr-forest', name: 'The forest stream', text: 'Lay a heavy thought on a leaf and let it go.' },
];
