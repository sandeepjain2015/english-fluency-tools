export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export type ChallengeWord = {
  id: string;
  word: string;
  meaningHi: string;
  example: string;
  difficulty: Difficulty;
};

export const challengeWords: ChallengeWord[] = [
  { id: "happy", word: "Happy", meaningHi: "खुश", example: "I feel happy when I spend time with my family.", difficulty: "Beginner" },
  { id: "beautiful", word: "Beautiful", meaningHi: "सुंदर", example: "We watched a beautiful sunset by the lake.", difficulty: "Beginner" },
  { id: "family", word: "Family", meaningHi: "परिवार", example: "My family enjoys having dinner together.", difficulty: "Beginner" },
  { id: "friend", word: "Friend", meaningHi: "दोस्त", example: "A good friend listens when you need help.", difficulty: "Beginner" },
  { id: "morning", word: "Morning", meaningHi: "सुबह", example: "I like to take a walk in the morning.", difficulty: "Beginner" },
  { id: "school", word: "School", meaningHi: "विद्यालय", example: "Our school has a large library.", difficulty: "Beginner" },
  { id: "water", word: "Water", meaningHi: "पानी", example: "Please drink a glass of water after your walk.", difficulty: "Beginner" },
  { id: "helpful", word: "Helpful", meaningHi: "मददगार", example: "The helpful shopkeeper showed us the way.", difficulty: "Beginner" },
  { id: "garden", word: "Garden", meaningHi: "बगीचा", example: "There are roses growing in the garden.", difficulty: "Beginner" },
  { id: "journey", word: "Journey", meaningHi: "यात्रा", example: "Our journey to the coast took three hours.", difficulty: "Beginner" },
  { id: "kind", word: "Kind", meaningHi: "दयालु", example: "It was kind of her to share her lunch.", difficulty: "Beginner" },
  { id: "laugh", word: "Laugh", meaningHi: "हँसना", example: "We laugh whenever he tells that story.", difficulty: "Beginner" },
  { id: "market", word: "Market", meaningHi: "बाज़ार", example: "I bought fresh fruit at the market.", difficulty: "Beginner" },
  { id: "music", word: "Music", meaningHi: "संगीत", example: "Soft music helps me relax in the evening.", difficulty: "Beginner" },
  { id: "neighbor", word: "Neighbor", meaningHi: "पड़ोसी", example: "Our neighbor brought us some mangoes.", difficulty: "Beginner" },
  { id: "quiet", word: "Quiet", meaningHi: "शांत", example: "I found a quiet place to read my book.", difficulty: "Beginner" },
  { id: "remember", word: "Remember", meaningHi: "याद रखना", example: "Please remember to call your grandmother.", difficulty: "Beginner" },
  { id: "simple", word: "Simple", meaningHi: "सरल", example: "The recipe is simple enough for anyone to follow.", difficulty: "Beginner" },
  { id: "travel", word: "Travel", meaningHi: "यात्रा करना", example: "I hope to travel to the mountains this year.", difficulty: "Beginner" },
  { id: "weekend", word: "Weekend", meaningHi: "सप्ताहांत", example: "We usually visit the park on the weekend.", difficulty: "Beginner" },
  { id: "confident", word: "Confident", meaningHi: "आत्मविश्वासी", example: "She felt confident before her presentation.", difficulty: "Intermediate" },
  { id: "opportunity", word: "Opportunity", meaningHi: "अवसर", example: "The internship gave me an opportunity to learn.", difficulty: "Intermediate" },
  { id: "improve", word: "Improve", meaningHi: "सुधारना", example: "Reading every day can improve your vocabulary.", difficulty: "Intermediate" },
  { id: "experience", word: "Experience", meaningHi: "अनुभव", example: "Working abroad was a valuable experience.", difficulty: "Intermediate" },
  { id: "responsibility", word: "Responsibility", meaningHi: "ज़िम्मेदारी", example: "Taking care of the plants is my responsibility.", difficulty: "Intermediate" },
  { id: "communication", word: "Communication", meaningHi: "संचार", example: "Clear communication helps teams work together.", difficulty: "Intermediate" },
  { id: "curious", word: "Curious", meaningHi: "जिज्ञासु", example: "The curious child asked how the train worked.", difficulty: "Intermediate" },
  { id: "decision", word: "Decision", meaningHi: "निर्णय", example: "We made a decision after discussing every option.", difficulty: "Intermediate" },
  { id: "environment", word: "Environment", meaningHi: "पर्यावरण", example: "Small choices can help protect the environment.", difficulty: "Intermediate" },
  { id: "flexible", word: "Flexible", meaningHi: "लचीला", example: "My flexible schedule lets me study in the morning.", difficulty: "Intermediate" },
  { id: "goal", word: "Goal", meaningHi: "लक्ष्य", example: "Practising for ten minutes is my goal today.", difficulty: "Intermediate" },
  { id: "independent", word: "Independent", meaningHi: "स्वतंत्र", example: "Living in a new city made him more independent.", difficulty: "Intermediate" },
  { id: "knowledge", word: "Knowledge", meaningHi: "ज्ञान", example: "Her knowledge of local history impressed us.", difficulty: "Intermediate" },
  { id: "notice", word: "Notice", meaningHi: "ध्यान देना", example: "Did you notice the new painting in the hallway?", difficulty: "Intermediate" },
  { id: "patient", word: "Patient", meaningHi: "धैर्यवान", example: "Be patient while you learn a new skill.", difficulty: "Intermediate" },
  { id: "reliable", word: "Reliable", meaningHi: "भरोसेमंद", example: "Our reliable bus arrives on time every day.", difficulty: "Intermediate" },
  { id: "solution", word: "Solution", meaningHi: "समाधान", example: "They found a simple solution to the problem.", difficulty: "Intermediate" },
  { id: "talent", word: "Talent", meaningHi: "प्रतिभा", example: "He has a talent for telling interesting stories.", difficulty: "Intermediate" },
  { id: "valuable", word: "Valuable", meaningHi: "मूल्यवान", example: "The feedback was valuable to our team.", difficulty: "Intermediate" },
  { id: "willing", word: "Willing", meaningHi: "इच्छुक", example: "She was willing to help her classmates prepare.", difficulty: "Intermediate" },
  { id: "determination", word: "Determination", meaningHi: "दृढ़ संकल्प", example: "With determination, he finished the long hike.", difficulty: "Advanced" },
  { id: "perspective", word: "Perspective", meaningHi: "दृष्टिकोण", example: "Travel gave her a different perspective on home.", difficulty: "Advanced" },
  { id: "consistency", word: "Consistency", meaningHi: "निरंतरता", example: "Consistency matters more than a perfect start.", difficulty: "Advanced" },
  { id: "accomplishment", word: "Accomplishment", meaningHi: "उपलब्धि", example: "Completing the course was a proud accomplishment.", difficulty: "Advanced" },
  { id: "nevertheless", word: "Nevertheless", meaningHi: "फिर भी", example: "The road was difficult; nevertheless, they continued.", difficulty: "Advanced" },
  { id: "adapt", word: "Adapt", meaningHi: "अनुकूल होना", example: "Good teams adapt when plans change.", difficulty: "Advanced" },
  { id: "ambitious", word: "Ambitious", meaningHi: "महत्वाकांक्षी", example: "Her ambitious plan included studying two languages.", difficulty: "Advanced" },
  { id: "anticipate", word: "Anticipate", meaningHi: "पहले से उम्मीद करना", example: "We anticipate a busy season at the café.", difficulty: "Advanced" },
  { id: "articulate", word: "Articulate", meaningHi: "स्पष्ट रूप से व्यक्त करना", example: "He could articulate his ideas with great clarity.", difficulty: "Advanced" },
  { id: "challenge", word: "Challenge", meaningHi: "चुनौती", example: "Learning to cook was a welcome challenge.", difficulty: "Advanced" },
  { id: "collaborate", word: "Collaborate", meaningHi: "सहयोग करना", example: "The designers collaborate on new projects.", difficulty: "Advanced" },
  { id: "compassion", word: "Compassion", meaningHi: "करुणा", example: "She treated everyone with compassion.", difficulty: "Advanced" },
  { id: "consequence", word: "Consequence", meaningHi: "परिणाम", example: "Every choice has a consequence.", difficulty: "Advanced" },
  { id: "curiosity", word: "Curiosity", meaningHi: "जिज्ञासा", example: "Curiosity encouraged him to explore the old house.", difficulty: "Advanced" },
  { id: "efficient", word: "Efficient", meaningHi: "कुशल", example: "This efficient method saves time and energy.", difficulty: "Advanced" },
  { id: "essential", word: "Essential", meaningHi: "आवश्यक", example: "A good night's sleep is essential for health.", difficulty: "Advanced" },
  { id: "generous", word: "Generous", meaningHi: "उदार", example: "Our generous host prepared a wonderful meal.", difficulty: "Advanced" },
  { id: "hesitate", word: "Hesitate", meaningHi: "झिझकना", example: "Do not hesitate to ask if you need directions.", difficulty: "Advanced" },
  { id: "influence", word: "Influence", meaningHi: "प्रभाव", example: "Teachers can have a lasting influence on students.", difficulty: "Advanced" },
  { id: "maintain", word: "Maintain", meaningHi: "बनाए रखना", example: "It takes effort to maintain a healthy routine.", difficulty: "Advanced" },
  { id: "overcome", word: "Overcome", meaningHi: "पार पाना", example: "She worked steadily to overcome her fear of heights.", difficulty: "Advanced" },
  { id: "resourceful", word: "Resourceful", meaningHi: "साधन-संपन्न", example: "The resourceful campers built a shelter from branches.", difficulty: "Advanced" },
  { id: "transform", word: "Transform", meaningHi: "बदल देना", example: "A short walk can transform my mood.", difficulty: "Advanced" },
];

export function selectSessionWords(
  difficulty: Difficulty,
  count: number,
  random: () => number = Math.random,
  previouslyUsedIds: readonly string[] = [],
): ChallengeWord[] {
  const pool = challengeWords.filter(item => item.difficulty === difficulty);
  const usedIds = new Set(previouslyUsedIds);
  const shuffle = (items: ChallengeWord[]) => {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    return shuffled;
  };
  const freshWords = shuffle(pool.filter(item => !usedIds.has(item.id)));
  const usedWords = shuffle(pool.filter(item => usedIds.has(item.id)));
  return [...freshWords, ...usedWords].slice(0, Math.min(count, pool.length));
}
