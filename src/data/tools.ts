export type Tool = {
  slug: string;
  name: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "All levels";
  duration: string;
  category: "Speaking" | "Vocabulary";
  icon: string;
  accent: string;
};

export const tools: Tool[] = [
  { slug: "word-to-sentence", name: "Word to Sentence Challenge", description: "Turn everyday words into clear, confident sentences.", difficulty: "Beginner", duration: "5–10 min", category: "Vocabulary", icon: "type", accent: "lavender" },
  { slug: "random-word-speaking", name: "Random Word Speaking", description: "Think on your feet and speak around a surprise word.", difficulty: "Intermediate", duration: "5 min", category: "Speaking", icon: "shuffle", accent: "mint" },
  { slug: "speak-on-a-topic", name: "Speak on a Topic", description: "Build a natural flow of ideas around familiar topics.", difficulty: "All levels", duration: "5–10 min", category: "Speaking", icon: "mic", accent: "peach" },
  { slug: "sentence-builder", name: "Sentence Builder", description: "Put words in order and make your sentence make sense.", difficulty: "Beginner", duration: "5 min", category: "Vocabulary", icon: "blocks", accent: "blue" },
  { slug: "question-answer", name: "Question Answer Challenge", description: "Practise giving thoughtful answers without overthinking.", difficulty: "Intermediate", duration: "5–10 min", category: "Speaking", icon: "messages", accent: "yellow" },
  { slug: "tongue-twisters", name: "Tongue Twister Practice", description: "Warm up your speech with playful sound patterns.", difficulty: "All levels", duration: "3–5 min", category: "Speaking", icon: "audio", accent: "pink" },
  { slug: "picture-description", name: "Picture Description", description: "Notice details and bring a scene to life with words.", difficulty: "Intermediate", duration: "5 min", category: "Speaking", icon: "image", accent: "mint" },
  { slug: "hindi-to-english", name: "Hindi to English Practice", description: "Find natural English ways to express familiar thoughts.", difficulty: "Beginner", duration: "5–10 min", category: "Vocabulary", icon: "translate", accent: "lavender" },
];
