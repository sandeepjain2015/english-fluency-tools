export type PracticePrompt = {
  id: string;
  prompt: string;
  detail?: string;
  hints?: string[];
  answers?: string[];
  explanation?: string;
  words?: string[];
};

export const phaseTwoContent: Record<string, PracticePrompt[]> = {
  "random-word-speaking": [
    { id: "market", prompt: "market", detail: "Describe a visit to a market." },
    { id: "promise", prompt: "promise", detail: "Tell a short story about keeping a promise." },
    { id: " 여행", prompt: "journey", detail: "Where would you go on a memorable journey?" },
    { id: "curious", prompt: "curious", detail: "Talk about something that made you curious." },
    { id: "neighbor", prompt: "neighbor", detail: "Describe a helpful neighbor." },
  ],
  "speak-on-a-topic": [
    { id: "routine", prompt: "A routine that helps me", hints: ["When you do it", "How it helps", "How you started"] },
    { id: "city", prompt: "A place in my city I enjoy", hints: ["What you see there", "When you go", "Why it matters to you"] },
    { id: "learning", prompt: "Something new I would like to learn", hints: ["What it is", "Why it interests you", "How you might begin"] },
    { id: "food", prompt: "A meal I enjoy sharing", hints: ["What is in it", "Who you share it with", "A memory connected to it"] },
  ],
  "sentence-builder": [
    { id: "morning", prompt: "Arrange the words into a sentence.", words: ["every", "morning", "I", "read", "the", "news"], answers: ["I read the news every morning."] },
    { id: "park", prompt: "Arrange the words into a sentence.", words: ["the", "children", "played", "in", "the", "park"], answers: ["The children played in the park."] },
    { id: "tea", prompt: "Arrange the words into a sentence.", words: ["would", "like", "I", "a", "cup", "of", "tea"], answers: ["I would like a cup of tea."] },
    { id: "because", prompt: "Arrange the words into a sentence.", words: ["we", "stayed", "inside", "because", "it", "was", "raining"], answers: ["We stayed inside because it was raining."] },
  ],
  "question-answer": [
    { id: "weekend", prompt: "What do you enjoy doing on a free day?", hints: ["Give one example", "Say why you enjoy it"] },
    { id: "advice", prompt: "What is one useful skill everyone should learn?", hints: ["Name the skill", "Explain where it helps"] },
    { id: "change", prompt: "If you could improve one thing in your neighborhood, what would it be?", hints: ["Describe the change", "Explain who it would help"] },
    { id: "book", prompt: "What makes a story memorable for you?", hints: ["Think about characters, events, or feelings", "Share an example"] },
  ],
  "tongue-twisters": [
    { id: "wood", prompt: "How much wood would a woodchuck chuck if a woodchuck could chuck wood?", detail: "Begin slowly, then repeat at a comfortable pace." },
    { id: "sells", prompt: "She sells seashells by the seashore.", detail: "Notice the difference between the 's' and 'sh' sounds." },
    { id: "pepper", prompt: "Peter Piper picked a peck of pickled peppers.", detail: "Say each word clearly before increasing your speed." },
    { id: "weather", prompt: "Whether the weather is warm, whether the weather is hot, we have to put up with the weather, whether we like it or not.", detail: "Pause briefly at each comma." },
  ],
  "picture-description": [
    { id: "park-scene", prompt: "Describe a peaceful park scene.", detail: "Imagine a tree-lined park with a winding path, a pond, two ducks, and a person reading on a bench.", hints: ["What is in the foreground?", "What might you hear?", "What could happen next?"] },
    { id: "cafe-scene", prompt: "Describe a busy café.", detail: "Imagine a small café: a barista serves coffee, friends talk by the window, and rain falls outside.", hints: ["Describe the people", "Mention sounds or smells", "How does the place feel?"] },
    { id: "market-scene", prompt: "Describe a street market.", detail: "Imagine colorful fruit stalls, shoppers carrying bags, and a vendor arranging fresh flowers.", hints: ["Name colors and objects", "What are people doing?", "What sounds might you hear?"] },
  ],
  "hindi-to-english": [
    { id: "water", prompt: "मुझे पानी चाहिए।", answers: ["I need water.", "I want water."], explanation: "Both are natural. 'Need' expresses necessity; 'want' expresses a preference." },
    { id: "late", prompt: "मुझे देर हो रही है।", answers: ["I am getting late.", "I'm getting late.", "I am running late.", "I'm running late."], explanation: "'I am running late' is a common natural expression." },
    { id: "help", prompt: "क्या आप मेरी मदद कर सकते हैं?", answers: ["Can you help me?", "Could you help me?"], explanation: "'Could you' sounds a little more polite. Other translations may also be valid." },
    { id: "home", prompt: "मैं घर जा रहा हूँ।", answers: ["I am going home.", "I'm going home."], explanation: "English usually says 'go home' without 'to'." },
    { id: "tea", prompt: "मुझे चाय पसंद है।", answers: ["I like tea.", "I love tea."], explanation: "Choose 'like' or 'love' to match how strongly you feel." },
  ],
};
