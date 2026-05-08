const OpenAI = require("openai");

const sampleQuestions = [
  {
    text: "What is a Stack?",
    type: "MCQ",
    options: ["FIFO structure", "LIFO structure", "Tree structure", "Graph structure"],
    correctAnswer: "LIFO structure",
    marks: 2
  },
  {
    text: "Which traversal uses recursion most commonly?",
    type: "MCQ",
    options: ["BFS", "DFS", "Binary Search", "Hashing"],
    correctAnswer: "DFS",
    marks: 2
  },
  {
    text: "Explain Queue with a real-life example.",
    type: "SHORT",
    options: [],
    correctAnswer: "A queue follows FIFO, such as people standing in a ticket line.",
    marks: 5
  }
];

async function generateQuestionPaper({ topic, difficulty, count, questionType, marks }) {
  if (!process.env.OPENAI_API_KEY) {
    return buildFallbackPaper(topic, difficulty, count, questionType, marks);
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.4,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: "Generate valid JSON only. Shape: {\"questions\":[{\"text\":\"\",\"type\":\"MCQ|SHORT|LONG\",\"options\":[],\"correctAnswer\":\"\",\"marks\":1}]}"
      },
      {
        role: "user",
        content: `Create ${count} ${difficulty} ${questionType} questions for ${topic}. Each question carries ${marks} marks. MCQs need four options.`
      }
    ]
  });

  const parsed = JSON.parse(response.choices[0].message.content);
  return { topic, difficulty, questions: parsed.questions };
}

function buildFallbackPaper(topic = "Data Structures", difficulty = "Medium", count = 5, questionType = "MCQ", marks = 2) {
  const base = sampleQuestions.map((question) => ({ ...question, marks, type: questionType === "MIXED" ? question.type : questionType }));
  while (base.length < Number(count)) {
    base.push({
      text: `${difficulty} question on ${topic}: Describe an important concept and its use case.`,
      type: questionType === "MCQ" ? "MCQ" : questionType,
      options: questionType === "MCQ" ? ["Option A", "Option B", "Option C", "Option D"] : [],
      correctAnswer: questionType === "MCQ" ? "Option A" : "Expected answer should include definition, example, and application.",
      marks
    });
  }
  return { topic, difficulty, questions: base.slice(0, Number(count)) };
}

module.exports = { generateQuestionPaper, sampleQuestions };
