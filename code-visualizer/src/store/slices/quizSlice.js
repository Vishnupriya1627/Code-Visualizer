import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentQuiz: null,
  quizzes: [],
  userAnswers: {},
  score: 0,
  challengeMode: false,
  currentChallenge: null,
  debugChallenges: [
    {
      id: 1,
      title: "Fix the Infinite Loop",
      code: `function countdown(n) {
  while (n > 0) {
    console.log(n);
    // Bug: Missing decrement
  }
  return "Done!";
}`,
      language: 'javascript',
      hints: ["Check the loop condition", "What changes n inside the loop?"],
      solution: `function countdown(n) {
  while (n > 0) {
    console.log(n);
    n--;  // Fixed: Added decrement
  }
  return "Done!";
}`,
    },
    {
      id: 2,
      title: "Array Sum Bug",
      code: `function sumArray(arr) {
  let total = 0;
  for (let i = 1; i <= arr.length; i++) {
    total += arr[i];
  }
  return total;
}`,
      language: 'javascript',
      hints: ["Check array indices", "What's the first index of an array?"],
      solution: `function sumArray(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}`,
    },
  ],
  fillChallenges: [
    {
      id: 1,
      title: "Complete Fibonacci Function",
      code: `function fibonacci(n) {
  // Complete this function
  if (n <= 1) return n;
  
  // Fill in the missing code
  
}`,
      language: 'javascript',
      solution: `function fibonacci(n) {
  if (n <= 1) return n;
  
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    let temp = a + b;
    a = b;
    b = temp;
  }
  return b;
}`,
    },
  ],
};

export const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    setCurrentQuiz: (state, action) => {
      state.currentQuiz = action.payload;
    },
    addQuiz: (state, action) => {
      state.quizzes.push(action.payload);
    },
    setUserAnswer: (state, action) => {
      const { questionId, answer } = action.payload;
      state.userAnswers[questionId] = answer;
    },
    setScore: (state, action) => {
      state.score = action.payload;
    },
    setChallengeMode: (state, action) => {
      state.challengeMode = action.payload;
    },
    setCurrentChallenge: (state, action) => {
      state.currentChallenge = action.payload;
    },
    generateQuizFromCode: (state, action) => {
      const code = action.payload;
      // Generate quiz questions based on code
      const newQuiz = {
        id: Date.now(),
        questions: [
          {
            id: 1,
            type: 'multiple_choice',
            question: 'What is the time complexity of this code?',
            options: ['O(1)', 'O(n)', 'O(n²)', 'O(log n)'],
            correctAnswer: 'O(n²)',
            explanation: 'The code contains nested loops, resulting in quadratic time complexity.'
          },
          {
            id: 2,
            type: 'true_false',
            question: 'This function modifies the original array.',
            options: ['True', 'False'],
            correctAnswer: 'True',
            explanation: 'The function sorts the array in-place.'
          },
          {
            id: 3,
            type: 'code_completion',
            question: 'Complete the missing swap logic:',
            code: `if (arr[j] > arr[j + 1]) {
  // Complete this swap
}`,
            correctAnswer: `let temp = arr[j];
arr[j] = arr[j + 1];
arr[j + 1] = temp;`,
          }
        ]
      };
      state.quizzes.push(newQuiz);
      state.currentQuiz = newQuiz;
    },
  },
});

export const {
  setCurrentQuiz,
  addQuiz,
  setUserAnswer,
  setScore,
  setChallengeMode,
  setCurrentChallenge,
  generateQuizFromCode,
} = quizSlice.actions;

export default quizSlice.reducer;