export type Section =
  | "English Grammar"
  | "Maths"
  | "Sense Organs"
  | "General Knowledge";

export type Question = {
  id: number;
  section: Section;
  prompt: string;
  options: string[];
  /** Index of the correct option. */
  answer: number;
};

export const POINTS_PER_CORRECT = 2;

export const SECTIONS: Section[] = [
  "English Grammar",
  "Maths",
  "Sense Organs",
  "General Knowledge",
];

export const QUESTIONS: Question[] = [
  { id: 1, section: "English Grammar", prompt: "Riya is a girl. ___ is dancing.", options: ["He", "She", "It"], answer: 1 },
  { id: 2, section: "English Grammar", prompt: "Rahul is a boy. ___ is playing.", options: ["She", "It", "He"], answer: 2 },
  { id: 3, section: "English Grammar", prompt: "The cat is small. ___ is cute.", options: ["It", "He", "She"], answer: 0 },
  { id: 4, section: "English Grammar", prompt: "I have ___ apple.", options: ["a", "an", "the"], answer: 1 },
  { id: 5, section: "English Grammar", prompt: "This is ___ ball.", options: ["an", "the", "a"], answer: 2 },
  { id: 6, section: "English Grammar", prompt: "The sun is in ___ sky.", options: ["a", "an", "the"], answer: 2 },
  { id: 7, section: "English Grammar", prompt: "___ is my pencil here.", options: ["This", "That", "Those"], answer: 0 },
  { id: 8, section: "English Grammar", prompt: "___ is a tall tree far away.", options: ["This", "That", "These"], answer: 1 },
  { id: 9, section: "English Grammar", prompt: "I saw ___ elephant.", options: ["a", "an", "the"], answer: 1 },
  { id: 10, section: "English Grammar", prompt: "___ is my mother.", options: ["He", "It", "She"], answer: 2 },

  { id: 11, section: "Maths", prompt: "25 + 14 = ?", options: ["39", "38", "40"], answer: 0 },
  { id: 12, section: "Maths", prompt: "36 + 22 = ?", options: ["56", "58", "57"], answer: 1 },
  { id: 13, section: "Maths", prompt: "49 + 10 = ?", options: ["59", "60", "58"], answer: 0 },
  { id: 14, section: "Maths", prompt: "18 + 17 = ?", options: ["34", "35", "36"], answer: 1 },
  { id: 15, section: "Maths", prompt: "45 − 12 = ?", options: ["32", "33", "34"], answer: 1 },
  { id: 16, section: "Maths", prompt: "60 − 25 = ?", options: ["35", "45", "30"], answer: 0 },
  { id: 17, section: "Maths", prompt: "48 − 19 = ?", options: ["28", "29", "30"], answer: 1 },
  { id: 18, section: "Maths", prompt: "32 − 16 = ?", options: ["16", "18", "14"], answer: 0 },
  { id: 19, section: "Maths", prompt: "3 × 2 = ?", options: ["5", "6", "8"], answer: 1 },
  { id: 20, section: "Maths", prompt: "4 × 5 = ?", options: ["15", "20", "25"], answer: 1 },
  { id: 21, section: "Maths", prompt: "6 × 3 = ?", options: ["18", "16", "12"], answer: 0 },
  { id: 22, section: "Maths", prompt: "5 × 5 = ?", options: ["20", "25", "30"], answer: 1 },
  { id: 23, section: "Maths", prompt: "6 × 6 = ?", options: ["30", "36", "32"], answer: 1 },
  { id: 24, section: "Maths", prompt: "4 × 3 = ?", options: ["12", "10", "14"], answer: 0 },
  { id: 25, section: "Maths", prompt: "5 × 6 = ?", options: ["25", "35", "30"], answer: 2 },
  { id: 26, section: "Maths", prompt: "2 × 6 = ?", options: ["10", "12", "14"], answer: 1 },

  { id: 27, section: "Sense Organs", prompt: "How many sense organs do we have?", options: ["Three", "Five", "Seven"], answer: 1 },
  { id: 28, section: "Sense Organs", prompt: "Which organ helps us to see?", options: ["Eyes", "Ears", "Nose"], answer: 0 },
  { id: 29, section: "Sense Organs", prompt: "Which organ helps us to hear?", options: ["Tongue", "Skin", "Ears"], answer: 2 },
  { id: 30, section: "Sense Organs", prompt: "Which organ helps us to smell?", options: ["Nose", "Eyes", "Hands"], answer: 0 },
  { id: 31, section: "Sense Organs", prompt: "Which organ helps us to taste?", options: ["Skin", "Tongue", "Ears"], answer: 1 },
  { id: 32, section: "Sense Organs", prompt: "Which organ helps us to feel things?", options: ["Eyes", "Nose", "Skin"], answer: 2 },
  { id: 33, section: "Sense Organs", prompt: "We use our eyes to see colours.", options: ["True", "False"], answer: 0 },
  { id: 34, section: "Sense Organs", prompt: "Which sense organ covers our body?", options: ["Skin", "Tongue", "Nose"], answer: 0 },
  { id: 35, section: "Sense Organs", prompt: "We hear music with our ___.", options: ["Eyes", "Ears", "Tongue"], answer: 1 },

  { id: 36, section: "General Knowledge", prompt: "How many days are there in a week?", options: ["5", "7", "8"], answer: 1 },
  { id: 37, section: "General Knowledge", prompt: "How many hours are there in a day?", options: ["12", "24", "30"], answer: 1 },
  { id: 38, section: "General Knowledge", prompt: "How many days are there in a leap year?", options: ["365", "366", "364"], answer: 1 },
  { id: 39, section: "General Knowledge", prompt: "How many days are there in a non-leap year?", options: ["366", "360", "365"], answer: 2 },
  { id: 40, section: "General Knowledge", prompt: "How many months are there in a year?", options: ["10", "12", "11"], answer: 1 },
  { id: 41, section: "General Knowledge", prompt: "How many days are there in two weeks?", options: ["14", "12", "16"], answer: 0 },
  { id: 42, section: "General Knowledge", prompt: "Which month has 29 days in a leap year?", options: ["January", "February", "March"], answer: 1 },
  { id: 43, section: "General Knowledge", prompt: "How many minutes are there in one hour?", options: ["30", "60", "100"], answer: 1 },
  { id: 44, section: "General Knowledge", prompt: "How many days are there in February in a normal year?", options: ["28", "29", "30"], answer: 0 },
  { id: 45, section: "General Knowledge", prompt: "Which day comes after Sunday?", options: ["Friday", "Monday", "Tuesday"], answer: 1 },
  { id: 46, section: "General Knowledge", prompt: "Which day comes before Friday?", options: ["Thursday", "Saturday", "Wednesday"], answer: 0 },
  { id: 47, section: "General Knowledge", prompt: "How many hours are there in two days?", options: ["24", "36", "48"], answer: 2 },
  { id: 48, section: "General Knowledge", prompt: "A leap year usually comes after how many years?", options: ["2", "4", "5"], answer: 1 },
  { id: 49, section: "General Knowledge", prompt: "How many days are there in three weeks?", options: ["21", "14", "28"], answer: 0 },
  { id: 50, section: "General Knowledge", prompt: "How many seconds are there in one minute?", options: ["30", "60", "100"], answer: 1 },
];

export const TOTAL_MARKS = QUESTIONS.length * POINTS_PER_CORRECT;
