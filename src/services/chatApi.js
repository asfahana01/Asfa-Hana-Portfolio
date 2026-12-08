import { personalInfo } from "../data/personalInfo";
import { skillCategories } from "../data/skills";
import { projectsData } from "../data/projects";
import { experiencesData, educationData } from "../data/experience";
import { achievementsData } from "../data/achievements";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function generateLocalAiraResponse(query) {
  const q = query.toLowerCase().trim();

  if (/^(hi|hello|hey|greetings|good morning|good evening|hola)\b/.test(q)) {
    return `Hi! I'm AIRA, Asfa Hana's portfolio assistant. You can ask me about Asfa's education, technical skills, projects (HomelyHub, KalaamGPT, Food-Genie, AI/ML projects), internships, achievements, or contact links.`;
  }

  if (/\b(who is asfa|about asfa|about her|introduce|background|profile|bio)\b/.test(q)) {
    return `Asfa Hana is a final-year Computer Science Engineering student at Dr. T. Thimmaiah Institute of Technology (2023–2027, CGPA: 8.9). She is an aspiring Software Development Engineer, Full Stack Developer, and Generative AI Enthusiast with hands-on experience in the MERN stack, Java, Python, Retrieval-Augmented Generation (RAG), semantic search, and vector databases.`;
  }

  if (/\b(homely\s?hub|rental|trip planner)\b/.test(q)) {
    const p = projectsData.find((item) => item.id === "homelyhub");
    return `**HomelyHub** is a full-stack rental platform built with ${p.technologies.join(", ")}. Key features include property listing & search, date-aware availability, booking & cancellation management, Razorpay payment verification, secure authentication, admin property management, interactive maps, and an AI-powered Trip Planner & property description generator.\n\nGitHub: ${p.githubLink}\nLive Demo: ${p.liveLink}`;
  }

  if (/\b(kalaam|kalam|rag|llama|chromadb|books|speeches)\b/.test(q)) {
    const p = projectsData.find((item) => item.id === "kalaamgpt");
    return `**KalaamGPT** is a domain-specific AI Q&A application inspired by Dr. A.P.J. Abdul Kalam, built with ${p.technologies.join(", ")}. It uses Retrieval-Augmented Generation (RAG) and semantic search over a curated knowledge base of 8 books and 33 speeches (276,000+ indexed words) stored in ChromaDB.\n\nGitHub: ${p.githubLink}`;
  }

  if (/\b(food\s?-?genie|food\s?ordering|restaurant|stripe)\b/.test(q)) {
    const p = projectsData.find((item) => item.id === "food-genie");
    return `**Food-Genie** is a full-stack food ordering application built during Asfa's Web Development Internship at Emertxe / Webstack Academy using ${p.technologies.join(", ")}. It supports restaurant browsing, menu management, shopping cart, order management, and Stripe payment integration.\n\nGitHub: ${p.githubLink}`;
  }

  if (/\b(wine|hiring|fake job|3skill|ai\/ml project|ml project)\b/.test(q)) {
    const p = projectsData.find((item) => item.id === "aiml-internship-projects");
    return `**AI/ML Internship Projects** (${p.technologies.join(", ")}) developed during Asfa's 3Skill Virtual Internship include:\n• Wine Quality Classification\n• AI-Based Hiring Prediction\n• Fake Job Posting Detection\n\nGitHub: ${p.githubLink}`;
  }

  if (/\b(project|projects|built|portfolio work|repositories|repo)\b/.test(q)) {
    return `Asfa has built four featured projects:\n1. HomelyHub — Full-stack rental platform with Razorpay & Groq AI Trip Planner (Live: https://homelyhub-c8km.onrender.com/)\n2. KalaamGPT — RAG-based Q&A over 8 books & 33 speeches using LLaMA 3.3 70B & ChromaDB\n3. Food-Genie — Full-stack MERN food ordering web app with Stripe & Cloudinary\n4. AI/ML Internship Projects — Wine Quality Classification, AI-Based Hiring Prediction & Fake Job Posting Detection\n\nGitHub: ${personalInfo.social.github}`;
  }

  if (/\b(skill|skills|tech|technology|technologies|stack|language|languages|framework|database|ai|ml|tools)\b/.test(q)) {
    const summary = skillCategories
      .map((cat) => `${cat.title}: ${cat.items.map((i) => i.name).join(", ")}`)
      .join("\n");
    return `Here are Asfa Hana's technical skills:\n\n${summary}`;
  }

  if (/\b(education|college|university|school|cgpa|percentage|degree|dr\.? t|thimmaiah|kvs|kendriya)\b/.test(q)) {
    return educationData
      .map(
        (edu) =>
          `• ${edu.degree} at ${edu.institution} (${edu.duration}) — ${edu.scoreLabel}: ${edu.scoreValue}`
      )
      .join("\n");
  }

  if (/\b(experience|intern|internship|emertxe|webstack|shell|corporate|infinox|treasurer|ieee|leadership)\b/.test(q)) {
    return experiencesData
      .map((exp) => `• ${exp.role} — ${exp.organization} (${exp.type}): ${exp.description}`)
      .join("\n\n");
  }

  if (/\b(achievement|achievements|award|awards|leetcode|hackathon|sih|vibe|debugging|sde sheet|competition)\b/.test(q)) {
    return `Asfa's verified achievements and activities:\n${achievementsData
      .map((a) => `• ${a.title}: ${a.description}`)
      .join("\n")}`;
  }

  if (/\b(contact|email|linkedin|github|social|reach|connect|resume|cv|hire)\b/.test(q)) {
    return `You can connect with Asfa Hana via:\n• GitHub: ${personalInfo.social.github}\n• LinkedIn: ${personalInfo.social.linkedin}\n• Contact Form: Available in the "Let's Connect" section (email delivery is currently in placeholder mode until credentials are configured)\n• Resume: Click "View Resume" in the Hero section to preview her resume placeholder.`;
  }

  if (/\b(interest|interests|passion|goal|career)\b/.test(q)) {
    return `Asfa is passionate about building scalable full-stack web applications and intelligent AI-powered solutions—especially combining clean user interfaces, robust backend systems, and Generative AI technologies like LLMs, RAG, semantic search, and vector databases.`;
  }

  return `I'm AIRA, designed specifically to answer questions about Asfa Hana's portfolio and professional journey. Feel free to ask about her education, technical skills, projects (HomelyHub, KalaamGPT, Food-Genie, AI/ML projects), internships, leadership & achievements, or social links!`;
}

export async function sendChatMessageStream(sessionId, message, onChunk, onStatus) {
  if (!API_BASE_URL) {
    onStatus?.("thinking");
    await new Promise((resolve) => setTimeout(resolve, 450));
    const reply = generateLocalAiraResponse(message);
    const words = reply.split(" ");
    for (let i = 0; i < words.length; i += 3) {
      const piece = words.slice(i, i + 3).join(" ") + (i + 3 < words.length ? " " : "");
      onChunk(piece);
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
    return;
  }

  onStatus?.("connecting");
  const response = await fetch(`${API_BASE_URL}/chat/stream`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id: sessionId, message }),
  });

  const contentType = response.headers.get("content-type") || "";
  if (!response.ok || !contentType.includes("text/event-stream") || !response.body) {
    throw new Error("Chatbot backend unavailable.");
  }

  onStatus?.("thinking");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const events = buffer.split("\n\n");
    buffer = events.pop() || "";

    for (const event of events) {
      const dataLine = event.split("\n").find((line) => line.startsWith("data: "));
      if (!dataLine) continue;
      const payload = dataLine.slice(6);
      if (payload === "[DONE]") return;
      const parsed = JSON.parse(payload);
      if (parsed.error) throw new Error(parsed.error);
      if (parsed.content) onChunk(parsed.content);
    }
  }
}
